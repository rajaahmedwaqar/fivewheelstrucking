-- FiveWheels: carrier lead submissions (home + contact forms share one table; `source` tells them apart).
-- Run in the Supabase SQL editor.

create table if not exists public.carrier_leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  source      text not null check (source in ('home', 'contact')),
  name        text not null check (char_length(name) between 1 and 120),
  phone       text not null check (char_length(phone) between 10 and 40),
  mc_dot      text check (mc_dot is null or char_length(mc_dot) <= 30),
  equipment   text not null check (equipment in ('Dry van','Reefer','Flatbed','Hotshot','Box truck','Power only','Other')),
  trucks      integer not null check (trucks between 1 and 500),
  lanes       text check (lanes is null or char_length(lanes) <= 200),
  message     text check (message is null or char_length(message) <= 2000)
);

create index if not exists carrier_leads_created_at_idx on public.carrier_leads (created_at desc);

-- Only the backend (service-role key, which bypasses RLS) may touch this table.
-- RLS on with no policies = the public anon key can neither read nor write submissions.
alter table public.carrier_leads enable row level security;
revoke all on public.carrier_leads from anon, authenticated;

-- Newer Supabase projects do not auto-grant new tables to any API role, so grant the backend explicitly.
-- (insert to store a submission; select so the insert can return the new row's id.)
grant select, insert on public.carrier_leads to service_role;
