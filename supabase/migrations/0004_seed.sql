-- Approved seed data only. No invented history, staff, fees, dates or media.
-- The weekly meal menu is intentionally absent (owner instruction).

insert into public.gallery_categories (name, slug, description, sort_order, is_active) values
  ('School Buildings & Compound', 'school-buildings-and-compound',
   'Our campus, buildings and outdoor learning spaces.', 1, true),
  ('Learners in School Uniforms', 'learners-in-school-uniforms',
   'Our learners representing Glorious in their school uniforms.', 2, true),
  ('Classrooms & Computer Laboratory', 'classrooms-and-computer-laboratory',
   'Learning spaces and computer lessons for Grades 1–9.', 3, true),
  ('Teachers & Learner Interaction', 'teachers-and-learner-interaction',
   'Teachers guiding, supporting and learning alongside learners.', 4, true),
  ('Sports, Events & Extracurricular Activities', 'sports-events-and-extracurricular-activities',
   'Sport, school events, the German Trip and Free Fun Day.', 5, true)
on conflict (slug) do nothing;

insert into public.academic_levels (slug, name, description, sort_order, is_published) values
  ('playgroup', 'Playgroup',
   'An early-years programme for children before Pre-Primary.', 1, true),
  ('pp1', 'PP1',
   'Pre-Primary 1, part of the early childhood years.', 2, true),
  ('pp2', 'PP2',
   'Pre-Primary 2, part of the early childhood years.', 3, true),
  ('lower-primary', 'Lower Primary (Grades 1–3)',
   'Grades 1 to 3. Computer lessons and German lessons are offered to all learners.', 4, true),
  ('upper-primary', 'Upper Primary (Grades 4–6)',
   'Grades 4 to 6. Computer lessons and German lessons are offered to all learners.', 5, true),
  ('junior-school', 'Junior School (Grades 7–9)',
   'Grades 7 to 9. Computer lessons and German lessons are offered to all learners.', 6, true)
on conflict (slug) do nothing;

-- facilities.title is not unique, so use an explicit existence check.
insert into public.facilities (title, description, icon_key, sort_order, is_published)
select v.title, v.description, v.icon_key, v.sort_order, v.is_published
from (values
  ('Modern TV Learning Centre',
   'A dedicated learning centre supporting teaching and learning at the school.', 'tv', 1, true),
  ('CCTV Surveillance',
   'CCTV surveillance helps keep the school environment safe and secure.', 'cctv', 2, true),
  ('Nurse Station & First Aid',
   'A nurse station and first aid kit support learners’ health and wellbeing on campus.', 'health', 3, true),
  ('Guidance & Counselling',
   'Guiding and counselling services are available to support learners.', 'counselling', 4, true)
) as v(title, description, icon_key, sort_order, is_published)
where not exists (
  select 1 from public.facilities f where f.title = v.title
);

insert into public.site_settings (key, value) values
  ('contact_phones', '["0708255641", "0798313906"]'::jsonb),
  ('contact_email', '"gloriousgroupofschool001@gmail.com"'::jsonb),
  ('school_location', '"Sixers, Kitengela, Kajiado County, Kenya"'::jsonb),
  ('school_motto', '"Education is the key for a better tomorrow."'::jsonb),
  ('school_slogan', '"Excellence in Learning. Success for Life."'::jsonb),
  ('announcement', '"Admissions Ongoing — Enquire Today"'::jsonb)
on conflict (key) do nothing;
