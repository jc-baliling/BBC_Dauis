-- Run in the Supabase SQL editor after deploying the migrations.
-- Configuration checks only. Never select message or contact data.
do $$
declare
  item text;
  role_name text;
begin
  if exists (select 1 from pg_class c join pg_namespace n on n.oid = c.relnamespace
             where n.nspname = 'public' and c.relkind in ('r','p') and not c.relrowsecurity)
    then raise exception 'Review public tables without RLS'; end if;

  foreach role_name in array array['anon', 'authenticated'] loop
    foreach item in array array['public.listener_requests','public.messages','public.download_leads'] loop
      if has_any_column_privilege(role_name, item, 'SELECT, INSERT, UPDATE, REFERENCES')
        or has_table_privilege(role_name, item, 'DELETE, TRUNCATE, TRIGGER')
        then raise exception 'Unexpected % access on %', role_name, item; end if;
    end loop;
    if has_function_privilege(role_name, 'public.take_submission_slot(text,text)', 'EXECUTE')
      then raise exception 'Limiter is exposed to %', role_name; end if;
  end loop;
  if not exists (select 1 from cron.job where jobname = 'submission-cleanup' and active)
    then raise exception 'Cleanup job not active'; end if;
end $$;

-- Review the results. Only an approved public PDF bucket should appear.
select id from storage.buckets where public;
select run.status, run.end_time from cron.job_run_details run
  join cron.job job on job.jobid = run.jobid
  where job.jobname = 'submission-cleanup' order by run.start_time desc limit 3;
