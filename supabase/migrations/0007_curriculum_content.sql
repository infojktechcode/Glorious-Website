-- Structured, admin-editable curriculum content.
-- Existing tables and policies are preserved; new columns are additive.
-- All new tables get RLS, least-privilege grants and published-only public reads.

alter table public.academic_levels
  add column if not exists grades_label text not null default '',
  add column if not exists objectives jsonb not null default '[]'::jsonb,
  add column if not exists learning_approach text not null default '',
  add column if not exists activities jsonb not null default '[]'::jsonb,
  add column if not exists learning_areas jsonb not null default '[]'::jsonb,
  add column if not exists official_reference text not null default '',
  add column if not exists curriculum_review_date date,
  add column if not exists image_path text;

create table if not exists public.academic_programmes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null check (char_length(btrim(title)) between 2 and 150),
  description text not null check (char_length(btrim(description)) between 2 and 5000),
  objectives jsonb not null default '[]'::jsonb,
  approach text not null default '',
  activities jsonb not null default '[]'::jsonb,
  official_status text not null default '',
  image_path text,
  is_published boolean not null default true,
  sort_order integer not null default 0 check (sort_order between 0 and 999),
  updated_at timestamptz not null default now()
);

drop trigger if exists academic_programmes_updated_at on public.academic_programmes;
create trigger academic_programmes_updated_at before update on public.academic_programmes
for each row execute function public.set_updated_at();

alter table public.academic_programmes enable row level security;

drop policy if exists "programmes_public_published" on public.academic_programmes;
create policy "programmes_public_published" on public.academic_programmes
for select to anon, authenticated using (is_published);

drop policy if exists "programmes_admin_manage" on public.academic_programmes;
create policy "programmes_admin_manage" on public.academic_programmes
for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.academic_programmes to anon;
grant select, insert, update, delete on public.academic_programmes to authenticated;
grant select, insert, update, delete on public.academic_programmes to service_role;
grant select, insert, update, delete on public.academic_levels to service_role;

-- Programme images live in school-media/academics/.
drop policy if exists "public_read_academic_media" on storage.objects;
create policy "public_read_academic_media" on storage.objects
for select to public
using (
  bucket_id = 'school-media'
  and (storage.foldername(name))[1] = 'academics'
  and (
    exists (select 1 from public.academic_levels l where l.image_path = name and l.is_published)
    or exists (select 1 from public.academic_programmes p where p.image_path = name and p.is_published)
  )
);

drop policy if exists "admin_manage_academic_media" on storage.objects;
create policy "admin_manage_academic_media" on storage.objects
for all to authenticated
using (
  bucket_id = 'school-media'
  and public.is_admin()
  and (storage.foldername(name))[1] = 'academics'
)
with check (
  bucket_id = 'school-media'
  and public.is_admin()
  and (storage.foldername(name))[1] = 'academics'
);

-- Seed the two school programmes. Detailed fallback copy lives in the typed
-- application defaults; administrators can refine these rows in the CMS.
insert into public.academic_programmes
  (slug, title, description, objectives, approach, activities, official_status, sort_order, is_published)
values
  (
    'computer-studies',
    'Computer Studies',
    'Computer lessons give every learner from Grade 1 to Grade 9 practical, age-appropriate experience with technology. The programme builds confidence with computer fundamentals and responsible digital habits that support learning across the curriculum.',
    '["Understand computer fundamentals and everyday hardware and software.", "Develop digital literacy and basic computer operations.", "Use keyboard and mouse skills with growing confidence.", "Create simple word-processed work and presentations.", "Practise internet safety and responsible technology use."]'::jsonb,
    'Short, practical sessions introduce one idea at a time and let learners practise it with guided, age-appropriate computer activities. Skills are revisited and extended as learners move through the grades.',
    '["Recognising and naming common computer parts.", "Keyboard and mouse practice through simple tasks.", "Typing short words and sentences in a word processor.", "Creating a simple slide or digital poster.", "Discussing safe and responsible behaviour online."]'::jsonb,
    'Glorious enrichment programme for Grades 1–9. Not presented as a standalone official CBC learning area.',
    1, true
  ),
  (
    'german-language',
    'German Language',
    'German lessons introduce learners from Grade 1 to Grade 9 to everyday German through vocabulary, songs, greetings and simple conversations. Activities are matched to age and language level so that each learner can take part with confidence.',
    '["Learn useful German vocabulary for everyday situations.", "Greet others and introduce themselves in German.", "Listen and respond to simple spoken German.", "Practise pronunciation and reading short words and phrases.", "Write simple words and short sentences."]'::jsonb,
    'Lessons are practical and oral-first: learners listen, repeat, play language games and use short phrases in familiar situations. Reading and writing are introduced gently as learners progress.',
    '["Greetings and simple introductions.", "Naming classroom objects and colours in German.", "Listening games and short songs.", "Reading short labelled words aloud.", "Writing a short German sentence or simple card."]'::jsonb,
    'Glorious enrichment programme for Grades 1–9. KICD publishes German designs for Grades 4–9 only.',
    2, true
  )
on conflict (slug) do nothing;

-- The school presents PP1 and PP2 as one stage on the public site.
insert into public.academic_levels (slug, name, description, sort_order, is_published)
values (
  'pre-primary',
  'Pre-Primary (PP1 & PP2)',
  'Pre-Primary 1 and Pre-Primary 2 build on the early-years foundation and prepare learners for Grade 1.',
  7,
  true
)
on conflict (slug) do nothing;
