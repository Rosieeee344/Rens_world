-- ============================================================
-- Migration 001: Create products table
-- Run in: Supabase Dashboard → SQL Editor
-- ============================================================

-- 1. Create category enum
do $$ begin
  create type public.category as enum ('bags', 'dresses', 'hygiene');
exception when duplicate_object then null;
end $$;

-- 2. Create products table
create table if not exists public.products (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  category    public.category not null,
  price       numeric(10, 2) not null check (price >= 0),
  description text not null default '',
  image_url   text,
  sizes       text[],
  in_stock    boolean not null default true,
  created_at  timestamptz not null default now()
);

-- 3. Indexes
create index if not exists products_category_idx on public.products (category);
create index if not exists products_created_at_idx on public.products (created_at desc);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.products enable row level security;

-- Clean slate
drop policy if exists "Anyone can read products" on public.products;
drop policy if exists "Public read access" on public.products;
drop policy if exists "Admin insert access" on public.products;
drop policy if exists "Admin update access" on public.products;
drop policy if exists "Admin delete access" on public.products;

-- Public: read-only
create policy "Anyone can read products"
  on public.products for select
  using (true);

-- Service role bypasses RLS entirely (handled client-side via service_role key).
-- No insert/update/delete policies for anon — admin operations require service_role key.

-- ============================================================
-- Permissions
-- ============================================================

grant usage on schema public to anon, authenticated, service_role;
grant select on public.products to anon, authenticated, service_role;
grant insert, update, delete on public.products to service_role;
