-- Add enrichment settings fields
insert into public.site_settings (key, value) values
  ('enrichment_title', '"Computer & German Lessons"'::jsonb),
  ('enrichment_description', '"Computer lessons and German lessons are offered to all learners from Grade 1 to Grade 9, giving every child access to digital skills and an additional language."'::jsonb)
on conflict (key) do nothing;