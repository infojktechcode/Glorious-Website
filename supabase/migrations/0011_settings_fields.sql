-- Add missing settings fields
insert into public.site_settings (key, value) values
  ('welcome_lead', '"Give Your Child a Brighter Tomorrow."'::jsonb),
  ('welcome_sub', '"Your Child''s Future Starts Here!"'::jsonb),
  ('tagline', '"Nurturing Bright Minds, Building Confident Futures."'::jsonb),
  ('admissions', '"Admissions Ongoing"'::jsonb),
  ('admissions_cta', '"Enquire Today"'::jsonb)
on conflict (key) do nothing;