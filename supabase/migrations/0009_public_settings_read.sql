-- Allow anonymous read of the small, explicitly approved subset of
-- site_settings that appears on the public website. All other setting keys
-- remain private to super admins via the existing policies.

drop policy if exists "settings_public_read_approved" on public.site_settings;
create policy "settings_public_read_approved" on public.site_settings
for select to anon, authenticated
using (
  key in (
    'contact_phones',
    'contact_email',
    'school_location',
    'school_motto',
    'school_slogan',
    'announcement'
  )
);

grant select on public.site_settings to anon;
