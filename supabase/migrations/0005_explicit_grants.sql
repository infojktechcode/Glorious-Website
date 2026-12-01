-- Supabase stopped implicitly exposing new `public` tables to the Data API on
-- 2026-10-30. Every table our supabase-js clients call needs an explicit
-- GRANT; RLS remains the row-level control. Grants are least-privilege:
-- anon may only SELECT published public content, authenticated admins can
-- mutate only through policies that call is_admin(), and the service role is
-- reserved for server-only inserts/provisioning.

grant usage on schema public to anon, authenticated, service_role;

-- Private tables must never be reachable by anonymous API clients.
revoke all on table
  public.admin_profiles,
  public.site_settings,
  public.admissions_enquiries
from anon;

-- Public content: anon gets read only (RLS filters to published/active).
revoke insert, update, delete on table
  public.news_posts,
  public.events,
  public.gallery_categories,
  public.gallery_images,
  public.academic_levels,
  public.facilities
from anon;

grant select on table
  public.news_posts,
  public.events,
  public.gallery_categories,
  public.gallery_images,
  public.academic_levels,
  public.facilities
to anon;

-- Authenticated admins: read everywhere allowed by RLS.
grant select on table
  public.admin_profiles,
  public.site_settings,
  public.admissions_enquiries,
  public.news_posts,
  public.events,
  public.gallery_categories,
  public.gallery_images,
  public.academic_levels,
  public.facilities
to authenticated;

-- CMS mutations (still gated by admin RLS policies).
grant insert, update, delete on table
  public.news_posts,
  public.events,
  public.gallery_categories,
  public.gallery_images,
  public.academic_levels,
  public.facilities
to authenticated;

-- Enquiry status changes and settings edits only; no public insert path.
grant update on public.admissions_enquiries to authenticated;
grant update on public.site_settings to authenticated;

-- Server-only service role (enquiry insert, first-admin/user provisioning).
grant select, insert, update, delete on table
  public.admin_profiles,
  public.site_settings,
  public.admissions_enquiries,
  public.news_posts,
  public.events,
  public.gallery_categories,
  public.gallery_images,
  public.academic_levels,
  public.facilities
to service_role;

-- Trigger and RLS helper functions must be executable by the roles that use
-- them. is_admin()/is_super_admin() stay revoked from PUBLIC and anon.
grant execute on function public.set_updated_at() to authenticated, service_role;
grant execute on function public.is_admin() to authenticated, service_role;
grant execute on function public.is_super_admin() to authenticated, service_role;
