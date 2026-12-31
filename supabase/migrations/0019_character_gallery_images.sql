-- Galeria pública de retratos do catálogo de personagens; somente administradores podem gerenciar.
create table if not exists public.character_gallery_images (
  slug text primary key check (slug ~ '^[a-z0-9-]{1,60}$'),
  image_url text not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users on delete set null
);
alter table public.character_gallery_images enable row level security;
grant select on public.character_gallery_images to anon, authenticated;
grant insert, update, delete on public.character_gallery_images to authenticated;
create policy character_gallery_public_read on public.character_gallery_images
  for select to anon, authenticated using (true);
create policy character_gallery_admin_insert on public.character_gallery_images
  for insert to authenticated with check (is_admin() and updated_by = auth.uid());
create policy character_gallery_admin_update on public.character_gallery_images
  for update to authenticated using (is_admin()) with check (is_admin() and updated_by = auth.uid());
create policy character_gallery_admin_delete on public.character_gallery_images
  for delete to authenticated using (is_admin());

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('chronicle-gallery','chronicle-gallery',true,5242880,array['image/png','image/jpeg','image/webp'])
on conflict(id) do nothing;
create policy character_gallery_public_storage_read on storage.objects
  for select to anon, authenticated using (bucket_id='chronicle-gallery');
create policy character_gallery_admin_storage_insert on storage.objects
  for insert to authenticated with check (bucket_id='chronicle-gallery' and is_admin());
create policy character_gallery_admin_storage_update on storage.objects
  for update to authenticated using (bucket_id='chronicle-gallery' and is_admin())
  with check (bucket_id='chronicle-gallery' and is_admin());
create policy character_gallery_admin_storage_delete on storage.objects
  for delete to authenticated using (bucket_id='chronicle-gallery' and is_admin());
