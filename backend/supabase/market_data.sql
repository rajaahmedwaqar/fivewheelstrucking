-- FiveWheels: trucking news + weekly diesel prices + sync log.
-- Run in the Supabase SQL editor AFTER schema.sql. Safe to run more than once.
-- All three tables are written only by the backend (service-role key). The public site reads them
-- through the Express API, so RLS is on with no policies and the public roles have no access.

-- ---------------------------------------------------------------------------
-- trucking_news: article METADATA only (title, link, short excerpt, image URL). Never full article text.
-- ---------------------------------------------------------------------------
create table if not exists public.trucking_news (
  id            uuid primary key default gen_random_uuid(),
  external_id   text,                                  -- the feed's own id (<guid>)
  title         text not null check (char_length(title) between 1 and 300),
  article_url   text not null unique                    -- normalized URL: also the duplicate guard
                  check (article_url ~ '^https://' and char_length(article_url) <= 600),
  description   text check (description is null or char_length(description) <= 600),
  image_url     text check (image_url is null or (image_url ~ '^https://' and char_length(image_url) <= 800)),
  publisher     text not null default 'FreightWaves',
  published_at  timestamptz not null,                  -- the publisher's real publication time
  category      text,
  imported_at   timestamptz not null default now(),
  is_active     boolean not null default true,         -- false = archived (old) or hidden
  created_at    timestamptz not null default now()
);
create index if not exists trucking_news_active_idx on public.trucking_news (is_active, published_at desc);

-- ---------------------------------------------------------------------------
-- diesel_prices: one row per series per weekly observation. Never updated, never deleted: history is kept.
-- series_id is the EIA series (US + 5 PADD regions); geography is its display name.
-- ---------------------------------------------------------------------------
create table if not exists public.diesel_prices (
  id                uuid primary key default gen_random_uuid(),
  source            text not null default 'EIA',
  series_id         text not null,                     -- e.g. EMD_EPD2D_PTE_NUS_DPG = U.S. No 2 Diesel Retail Prices (on-highway)
  geography         text not null,
  price             numeric(6,3) not null check (price > 0 and price < 20),
  currency          text not null default 'USD',
  unit              text not null default 'gallon',
  observation_date  date not null,                     -- the week the price applies to (EIA's Monday)
  retrieved_at      timestamptz not null default now(),
  created_at        timestamptz not null default now(),
  unique (series_id, observation_date)                 -- the same weekly observation can never be stored twice
);
create index if not exists diesel_prices_series_date_idx on public.diesel_prices (series_id, observation_date desc);

-- ---------------------------------------------------------------------------
-- sync_runs: one row per synchronization attempt (drives "last successful update").
-- ---------------------------------------------------------------------------
create table if not exists public.sync_runs (
  id           uuid primary key default gen_random_uuid(),
  source       text not null check (source in ('news', 'diesel')),
  status       text not null check (status in ('success', 'partial', 'error')),
  added        integer not null default 0,
  message      text check (message is null or char_length(message) <= 1000),
  started_at   timestamptz not null,
  finished_at  timestamptz not null default now()
);
create index if not exists sync_runs_source_idx on public.sync_runs (source, finished_at desc);

-- ---------------------------------------------------------------------------
-- Permissions: backend only.
-- ---------------------------------------------------------------------------
alter table public.trucking_news enable row level security;
alter table public.diesel_prices enable row level security;
alter table public.sync_runs     enable row level security;

revoke all on public.trucking_news, public.diesel_prices, public.sync_runs from anon, authenticated;

grant select, insert on public.trucking_news to service_role;
grant update (is_active) on public.trucking_news to service_role;   -- archiving old articles; nothing else is ever edited
grant select, insert on public.diesel_prices to service_role;       -- no update, no delete: history is immutable
grant select, insert on public.sync_runs     to service_role;
