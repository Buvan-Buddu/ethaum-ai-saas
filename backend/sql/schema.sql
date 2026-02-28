-- EthAum.ai (Phase 2) - PostgreSQL schema for Supabase
-- Apply this in Supabase SQL editor or via migration tooling.

-- UUID generation
create extension if not exists pgcrypto;

-- 1) startups
create table if not exists public.startups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  logo_url text,
  category text not null,
  arr_range text not null,
  upvotes integer not null default 0,
  vision integer not null default 50,
  execution integer not null default 50,
  engagement_score integer not null default 50,
  score integer not null default 0,
  badge text not null default 'Emerging',
  created_at timestamptz not null default now(),
  constraint startups_upvotes_nonneg check (upvotes >= 0),
  constraint startups_vision_range check (vision between 0 and 100),
  constraint startups_execution_range check (execution between 0 and 100),
  constraint startups_engagement_range check (engagement_score between 0 and 100),
  constraint startups_score_range check (score between 0 and 100)
);

create index if not exists startups_score_idx on public.startups (score desc);
create index if not exists startups_category_idx on public.startups (category);
create index if not exists startups_created_at_idx on public.startups (created_at desc);

-- 2) reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  startup_id uuid not null references public.startups(id) on delete cascade,
  rating integer not null,
  roi_score integer,
  integration_difficulty integer,
  review_text text not null,
  is_flagged_fake boolean not null default false,
  created_at timestamptz not null default now(),
  constraint reviews_rating_range check (rating between 1 and 5),
  constraint reviews_roi_range check (roi_score is null or roi_score between 1 and 10),
  constraint reviews_integration_range check (integration_difficulty is null or integration_difficulty between 1 and 5)
);

create index if not exists reviews_startup_id_idx on public.reviews (startup_id);
create index if not exists reviews_created_at_idx on public.reviews (created_at desc);
create index if not exists reviews_flagged_idx on public.reviews (startup_id, is_flagged_fake);

-- 3) enterprises
create table if not exists public.enterprises (
  id uuid primary key default gen_random_uuid(),
  name text,
  industry text not null,
  budget_range text not null,
  needs text,
  created_at timestamptz not null default now()
);

create index if not exists enterprises_created_at_idx on public.enterprises (created_at desc);
create index if not exists enterprises_industry_idx on public.enterprises (industry);

-- Helpful view (computed metrics) for frontend/dashboard.
-- This does not add columns to the base tables.
create or replace view public.startups_with_metrics as
select
  s.*,
  coalesce(avg(r.rating) filter (where r.is_flagged_fake = false), 0)::numeric(4,2) as avg_rating,
  count(r.*) filter (where r.is_flagged_fake = false) as review_count
from public.startups s
left join public.reviews r on r.startup_id = s.id
group by s.id;
