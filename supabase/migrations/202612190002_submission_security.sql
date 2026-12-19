-- Apply after the church and listener migrations. Requires Supabase Cron.
create extension if not exists pg_cron;

alter table public.messages enable row level security;
alter table public.download_leads enable row level security;
alter table public.listener_requests enable row level security;
revoke all on public.messages, public.download_leads, public.listener_requests
  from public, anon, authenticated;
grant insert on public.messages, public.download_leads, public.listener_requests to service_role;

-- Leave legacy records for manual retention review.
alter table public.messages add column consented_at timestamptz;
alter table public.listener_requests add column consented_at timestamptz;
alter table public.download_leads add column consented_at timestamptz;

do $$
declare
  content_table text;
begin
  foreach content_table in array array['events', 'service_times', 'programs'] loop
    if to_regclass('public.' || content_table) is null then continue; end if;
    execute format('alter table public.%I enable row level security', content_table);
    execute format('revoke all on public.%I from public, anon, authenticated', content_table);
    execute format('grant select on public.%I to anon, authenticated', content_table);
    -- Restrictive policy also constrains any existing permissive read policies.
    execute format('create policy published_only on public.%I as restrictive for select to anon, authenticated using (is_published is true)', content_table);
    execute format('create policy published_read on public.%I for select to anon, authenticated using (is_published is true)', content_table);
  end loop;
end $$;

create schema if not exists submission_private;
revoke all on schema submission_private from public, anon, authenticated;
create table submission_private.slots (
  scope text not null,
  bucket text not null,
  taken_at timestamptz not null default clock_timestamp()
);
alter table submission_private.slots enable row level security;
create index slots_lookup on submission_private.slots (scope, bucket, taken_at);
create index slots_expiry on submission_private.slots (taken_at);

create function public.take_submission_slot(p_scope text, p_bucket text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  period interval := interval '10 minutes';
  capacity integer := 5;
begin
  if p_scope is null or p_bucket is null then return false; end if;
  if p_scope = 'notification' and p_bucket = 'studio' then
    period := interval '1 hour';
    capacity := 10;
  elsif p_scope not in ('contact', 'download', 'requests') or p_bucket !~ '^[0-9a-f]{64}$' then
    return false;
  end if;

  -- Serialize a single bucket across concurrent server instances.
  perform pg_advisory_xact_lock(hashtextextended(p_scope || ':' || p_bucket, 0));
  if (select count(*) from submission_private.slots
      where scope = p_scope and bucket = p_bucket
        and taken_at > clock_timestamp() - period) >= capacity then
    return false;
  end if;
  insert into submission_private.slots(scope, bucket) values (p_scope, p_bucket);
  return true;
end $$;
revoke all on function public.take_submission_slot(text,text) from public, anon, authenticated;
grant execute on function public.take_submission_slot(text,text) to service_role;

select cron.schedule('submission-cleanup', '*/15 * * * *', $cleanup$
  delete from submission_private.slots where taken_at < now() - interval '1 hour';
  delete from public.messages where consented_at < now() - interval '90 days';
  delete from public.listener_requests where consented_at < now() - interval '90 days';
  delete from public.download_leads where consented_at < now() - interval '90 days';
$cleanup$);
