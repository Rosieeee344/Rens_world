-- ============================================================
-- Migration 002: Storage bucket for product images
-- Run in: Supabase Dashboard → SQL Editor
-- ============================================================

-- Create the storage bucket (publicly readable)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880, -- 5 MB limit
  array['image/jpeg','image/png','image/webp','image/gif','image/svg+xml']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif','image/svg+xml'];

-- Public read access
drop policy if exists "Anyone can view product images" on storage.objects;
create policy "Anyone can view product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Service role can upload/update/delete
drop policy if exists "Service role can manage images" on storage.objects;
create policy "Service role can manage images"
  on storage.objects for insert
  with check (bucket_id = 'product-images');

create policy "Service role can update images"
  on storage.objects for update
  using (bucket_id = 'product-images')
  with check (bucket_id = 'product-images');

create policy "Service role can delete images"
  on storage.objects for delete
  using (bucket_id = 'product-images');
