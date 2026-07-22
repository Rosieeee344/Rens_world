-- ============================================================
-- Migration: Create products table
-- Run this in: Supabase Dashboard → SQL Editor, or via CLI:
--   supabase db push
-- ============================================================

-- 1. Create category enum type
create type public.category as enum ('bags', 'dresses', 'hygiene');

-- 2. Create products table
create table public.products (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  category    public.category not null,
  price       numeric(10, 2) not null check (price >= 0),
  description text not null default '',
  image_url   text,
  sizes       text[],          -- e.g. ARRAY['S','M','L','XL'] — null for non-sized items
  in_stock    boolean not null default true,
  created_at  timestamptz not null default now()
);

-- 3. Index for fast category filtering
create index products_category_idx on public.products (category);

-- ============================================================
-- Row Level Security
-- ============================================================

-- Enable RLS on the table
alter table public.products enable row level security;

-- Public read-only: anyone (including unauthenticated users) can SELECT
create policy "Public read access on products"
  on public.products
  for select
  using (true);

-- No public INSERT / UPDATE / DELETE policies are created.
-- Only authenticated database roles (e.g. service_role or admin via Supabase Dashboard)
-- can write to this table.

-- ============================================================
-- Supabase Storage: product-images bucket
-- Run this block ONCE after creating the migration above.
-- ============================================================

-- Create a public storage bucket for product images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Allow anyone to read objects from this bucket
create policy "Public read access on product-images"
  on storage.objects
  for select
  using (bucket_id = 'product-images');

-- ============================================================
-- Sample seed data (optional — remove before production)
-- ============================================================

insert into public.products (name, category, price, description, sizes, in_stock)
values
  ('Classic Tote Bag',    'bags',    45.00, 'Spacious everyday tote with inner pockets. Available in black and tan.', null, true),
  ('Mini Crossbody Bag',  'bags',    35.00, 'Compact crossbody perfect for a night out. Adjustable strap.', null, true),
  ('Floral Midi Dress',   'dresses', 85.00, 'Lightweight floral midi dress, great for warm weather.', ARRAY['XS','S','M','L','XL'], true),
  ('Linen Wrap Dress',    'dresses', 75.00, 'Breathable linen wrap dress with tie waist.', ARRAY['S','M','L'], true),
  ('Shea Butter Lotion',  'hygiene', 18.00, '100% natural shea butter body lotion. 250 ml.', null, true),
  ('Activated Charcoal Soap', 'hygiene', 12.00, 'Deep-cleansing charcoal bar soap for face and body.', null, true);
