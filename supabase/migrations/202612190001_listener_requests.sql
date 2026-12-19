create table public.listener_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  type text not null check (type in ('prayer','dedication','greeting')),
  message text not null check (char_length(message) between 1 and 600),
  status text not null default 'new' check (status in ('new','read','aired','closed')),
  created_at timestamptz not null default now()
);
alter table public.listener_requests enable row level security;
revoke all on public.listener_requests from public, anon, authenticated;
grant insert on public.listener_requests to service_role;
