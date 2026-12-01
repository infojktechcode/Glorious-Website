-- Row Level Security for every table exposed through Supabase APIs.
-- Public visitors can only read published, active content.
-- Enquiries, profiles and settings are never publicly readable.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.admin_profiles p
    where p.id = auth.uid() and p.role in ('super_admin', 'content_admin')
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.admin_profiles p
    where p.id = auth.uid() and p.role = 'super_admin'
  );
$$;

revoke all on function public.is_admin() from public, anon;
revoke all on function public.is_super_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_super_admin() to authenticated;

alter table public.admin_profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.admissions_enquiries enable row level security;
alter table public.news_posts enable row level security;
alter table public.events enable row level security;
alter table public.gallery_categories enable row level security;
alter table public.gallery_images enable row level security;
alter table public.academic_levels enable row level security;
alter table public.facilities enable row level security;

-- admin_profiles: own record or super-admin overview only.
drop policy if exists "profiles_select_own_or_super" on public.admin_profiles;
create policy "profiles_select_own_or_super" on public.admin_profiles
for select to authenticated
using (id = auth.uid() or public.is_super_admin());

drop policy if exists "profiles_super_admin_manage" on public.admin_profiles;
create policy "profiles_super_admin_manage" on public.admin_profiles
for all to authenticated
using (public.is_super_admin()) with check (public.is_super_admin());

-- site_settings: super-admin only.
drop policy if exists "settings_admin_read" on public.site_settings;
create policy "settings_admin_read" on public.site_settings
for select to authenticated using (public.is_admin());

drop policy if exists "settings_super_admin_manage" on public.site_settings;
create policy "settings_super_admin_manage" on public.site_settings
for all to authenticated
using (public.is_super_admin()) with check (public.is_super_admin());

-- admissions_enquiries: no public insert/select. Writes use the server-only
-- service-role client; authenticated admins may only read and update status.
drop policy if exists "enquiries_admin_read" on public.admissions_enquiries;
create policy "enquiries_admin_read" on public.admissions_enquiries
for select to authenticated using (public.is_admin());

drop policy if exists "enquiries_admin_update" on public.admissions_enquiries;
create policy "enquiries_admin_update" on public.admissions_enquiries
for update to authenticated
using (public.is_admin()) with check (public.is_admin());

-- news_posts: public sees published only; admins manage all states.
drop policy if exists "news_public_published" on public.news_posts;
create policy "news_public_published" on public.news_posts
for select to anon, authenticated using (status = 'published');

drop policy if exists "news_admin_manage" on public.news_posts;
create policy "news_admin_manage" on public.news_posts
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- events: same draft/published split.
drop policy if exists "events_public_published" on public.events;
create policy "events_public_published" on public.events
for select to anon, authenticated using (status = 'published');

drop policy if exists "events_admin_manage" on public.events;
create policy "events_admin_manage" on public.events
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- gallery_categories: active categories are public; admins manage all.
drop policy if exists "gallery_categories_public_active" on public.gallery_categories;
create policy "gallery_categories_public_active" on public.gallery_categories
for select to anon, authenticated using (is_active);

drop policy if exists "gallery_categories_admin_manage" on public.gallery_categories;
create policy "gallery_categories_admin_manage" on public.gallery_categories
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- gallery_images: only published images in active categories are public.
drop policy if exists "gallery_images_public_published" on public.gallery_images;
create policy "gallery_images_public_published" on public.gallery_images
for select to anon, authenticated
using (
  is_published
  and exists (
    select 1 from public.gallery_categories c
    where c.id = category_id and c.is_active
  )
);

drop policy if exists "gallery_images_admin_manage" on public.gallery_images;
create policy "gallery_images_admin_manage" on public.gallery_images
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- academic_levels and facilities: public sees published rows only.
drop policy if exists "levels_public_published" on public.academic_levels;
create policy "levels_public_published" on public.academic_levels
for select to anon, authenticated using (is_published);

drop policy if exists "levels_admin_manage" on public.academic_levels;
create policy "levels_admin_manage" on public.academic_levels
for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "facilities_public_published" on public.facilities;
create policy "facilities_public_published" on public.facilities
for select to anon, authenticated using (is_published);

drop policy if exists "facilities_admin_manage" on public.facilities;
create policy "facilities_admin_manage" on public.facilities
for all to authenticated using (public.is_admin()) with check (public.is_admin());
