-- Storage separation. The existing school-media bucket stays public because
-- the public website serves its approved images through next/image. Two new
-- buckets are PRIVATE and restrict access to authorised staff.
--   school-private : administrative documents (admins)
--   learner-files  : sensitive learner-related files (super admins only)

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'school-private',
    'school-private',
    false,
    10485760,
    array[
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/png'
    ]::text[]
  ),
  (
    'learner-files',
    'learner-files',
    false,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']::text[]
  )
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Administrative documents: read/write only for authenticated admins.
drop policy if exists "admin_private_documents" on storage.objects;
create policy "admin_private_documents" on storage.objects
for all to authenticated
using (
  bucket_id = 'school-private'
  and public.is_admin()
)
with check (
  bucket_id = 'school-private'
  and public.is_admin()
);

-- Sensitive learner files: super admins only. No anon access.
drop policy if exists "super_admin_learner_files" on storage.objects;
create policy "super_admin_learner_files" on storage.objects
for all to authenticated
using (
  bucket_id = 'learner-files'
  and public.is_super_admin()
)
with check (
  bucket_id = 'learner-files'
  and public.is_super_admin()
);
