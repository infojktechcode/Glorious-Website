-- Glorious Group of Schools — core schema.
-- All identifiers are fixed; no dynamic SQL. UUID primary keys throughout.

create extension if not exists pgcrypto;

do $$ begin
  create type public.admin_role as enum ('super_admin', 'content_admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.enquiry_status as enum ('new', 'contacted', 'follow_up', 'closed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.content_status as enum ('draft', 'published');
exception when duplicate_object then null; end $$;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Admin profiles: one row per authorised staff account.
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 2 and 120),
  role public.admin_role not null default 'content_admin',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists admin_profiles_updated_at on public.admin_profiles;
create trigger admin_profiles_updated_at before update on public.admin_profiles
for each row execute function public.set_updated_at();

-- Editable public settings and private configuration.
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique check (char_length(btrim(key)) between 2 and 80),
  value jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

drop trigger if exists site_settings_updated_at on public.site_settings;
create trigger site_settings_updated_at before update on public.site_settings
for each row execute function public.set_updated_at();

-- Public admissions enquiries. Never readable by unauthenticated visitors.
create table if not exists public.admissions_enquiries (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null check (char_length(btrim(parent_name)) between 2 and 120),
  phone text not null check (char_length(btrim(phone)) between 9 and 30),
  email text check (email is null or char_length(email) <= 254),
  intended_level text not null check (char_length(intended_level) <= 60),
  preferred_contact_method text check (preferred_contact_method is null or preferred_contact_method in ('Phone', 'Email', 'Either')),
  message text check (message is null or char_length(message) <= 2000),
  consent_to_contact boolean not null default false check (consent_to_contact = true),
  status public.enquiry_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists admissions_enquiries_status_created_idx
  on public.admissions_enquiries (status, created_at desc);

drop trigger if exists admissions_enquiries_updated_at on public.admissions_enquiries;
create trigger admissions_enquiries_updated_at before update on public.admissions_enquiries
for each row execute function public.set_updated_at();

-- News. Body is plain text; HTML is rejected by application validation.
create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 2 and 200),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  excerpt text not null check (char_length(btrim(excerpt)) between 2 and 300),
  body text not null check (char_length(btrim(body)) between 2 and 20000),
  cover_image_path text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint news_published_has_date check (status <> 'published' or published_at is not null)
);

create index if not exists news_posts_status_published_idx
  on public.news_posts (status, published_at desc);

drop trigger if exists news_posts_updated_at on public.news_posts;
create trigger news_posts_updated_at before update on public.news_posts
for each row execute function public.set_updated_at();

-- Events and announcements. Dates are entered by authorised staff only.
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 2 and 200),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text not null check (char_length(btrim(description)) between 2 and 2000),
  event_date date,
  cover_image_path text,
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists events_status_idx on public.events (status, event_date nulls last);

drop trigger if exists events_updated_at on public.events;
create trigger events_updated_at before update on public.events
for each row execute function public.set_updated_at();

-- The five fixed gallery categories requested by the school.
create table if not exists public.gallery_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(btrim(name)) between 2 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text not null default '',
  sort_order integer not null default 0 check (sort_order between 0 and 999),
  is_active boolean not null default true
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.gallery_categories(id) on delete cascade,
  storage_path text not null unique check (char_length(storage_path) between 5 and 300),
  alt_text text not null check (char_length(btrim(alt_text)) between 5 and 200),
  caption text check (caption is null or char_length(caption) <= 300),
  sort_order integer not null default 0 check (sort_order between 0 and 9999),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null
);

create index if not exists gallery_images_category_idx
  on public.gallery_images (category_id, is_published, sort_order);

-- Editable descriptions for the school's published level overview.
create table if not exists public.academic_levels (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null check (char_length(btrim(name)) between 2 and 150),
  description text not null check (char_length(btrim(description)) between 2 and 2000),
  sort_order integer not null default 0 check (sort_order between 0 and 999),
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

drop trigger if exists academic_levels_updated_at on public.academic_levels;
create trigger academic_levels_updated_at before update on public.academic_levels
for each row execute function public.set_updated_at();

-- Facilities approved by the school.
create table if not exists public.facilities (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 2 and 150),
  description text not null check (char_length(btrim(description)) between 2 and 1000),
  icon_key text not null check (icon_key in ('tv', 'cctv', 'health', 'counselling')),
  image_path text,
  sort_order integer not null default 0 check (sort_order between 0 and 999),
  is_published boolean not null default true
);

create index if not exists facilities_published_idx
  on public.facilities (is_published, sort_order);
