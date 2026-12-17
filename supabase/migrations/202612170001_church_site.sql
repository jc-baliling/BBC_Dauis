create extension if not exists pgcrypto;

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  type text not null check (type in ('message', 'prayer', 'decision')),
  body text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table public.messages enable row level security;
revoke all on public.messages from anon, authenticated;

create table if not exists public.download_leads (
  id uuid primary key default gen_random_uuid(),
  name text,
  phone text,
  resource text not null default 'your-new-life-in-christ',
  created_at timestamptz not null default now()
);
alter table public.download_leads enable row level security;
revoke all on public.download_leads from anon, authenticated;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  starts_at timestamptz,
  image_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.events enable row level security;
drop policy if exists "Public can read published events" on public.events;
create policy "Public can read published events" on public.events for select to anon, authenticated using (is_published = true);

create table if not exists public.service_times (
  id uuid primary key default gen_random_uuid(),
  day text not null,
  label text not null,
  time_text text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true
);
alter table public.service_times enable row level security;
drop policy if exists "Public can read published service times" on public.service_times;
create policy "Public can read published service times" on public.service_times for select to anon, authenticated using (is_published = true);
grant select on public.events, public.service_times to anon, authenticated;
