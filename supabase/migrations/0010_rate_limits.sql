-- Database-backed, server-only rate-limit events. No anon/authenticated
-- grant: only the service-role key (used by Server Actions) can write here.

create table if not exists public.rate_limit_events (
  id uuid primary key default gen_random_uuid(),
  bucket text not null check (bucket in ('login', 'enquiry')),
  ip_hash text not null check (length(ip_hash) between 32 and 128),
  created_at timestamptz not null default now()
);

create index if not exists rate_limit_events_lookup_idx
  on public.rate_limit_events (bucket, ip_hash, created_at desc);

alter table public.rate_limit_events enable row level security;

revoke all on table public.rate_limit_events from anon, authenticated;
grant select, insert, delete on public.rate_limit_events to service_role;
