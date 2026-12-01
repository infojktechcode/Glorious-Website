-- Approved school media bucket. Public reads are limited to branding/news
-- assets and gallery images explicitly marked published by an administrator.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'school-media',
  'school-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']::text[]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

grant select on public.gallery_images to anon, authenticated;

drop policy if exists "public_read_approved_media" on storage.objects;
create policy "public_read_approved_media" on storage.objects
for select to public
using (
  bucket_id = 'school-media'
  and (
    (storage.foldername(name))[1] in ('branding', 'news')
    or exists (
      select 1 from public.gallery_images gi
      where gi.storage_path = name and gi.is_published
    )
  )
);

drop policy if exists "admin_manage_school_media" on storage.objects;
create policy "admin_manage_school_media" on storage.objects
for all to authenticated
using (
  bucket_id = 'school-media'
  and public.is_admin()
  and (storage.foldername(name))[1] in
      ('branding', 'campus', 'learners', 'classrooms', 'teachers', 'sports-events', 'news')
)
with check (
  bucket_id = 'school-media'
  and public.is_admin()
  and (storage.foldername(name))[1] in
      ('branding', 'campus', 'learners', 'classrooms', 'teachers', 'sports-events', 'news')
);
