# Supabase Setup & Readiness Guide

This document prepares the existing application for a **real Supabase project**.
No credentials are included here. Values shown as `<…>` must be supplied by you.

> **Security incident notice:** live Supabase URL, publishable key, service-role
> JWT and a database password were previously pasted into a chat message. Treat
> the service-role key and database password as compromised and **rotate both**
> in the Supabase dashboard before using this project. Use a scoped Personal
> Access Token for CLI work; never put a token or password in a file.

---

## Readiness audit findings (code reviewed on 2026-11-30)

### Tables, relationships, indexes and constraints

| Table | Key / relationships | Indexes & constraints | RLS outcome |
|---|---|---|---|
| `admin_profiles` | PK `id` → `auth.users(id)` ON DELETE CASCADE | role enum, display-name check, `updated_at` trigger | Own row or super-admin read; super-admin manage |
| `site_settings` | PK UUID, `updated_by` → `auth.users` | Unique `key`, JSONB value, `updated_at` trigger | Admin read, super-admin write |
| `admissions_enquiries` | PK UUID | Status enum, consent-true check, length checks, `(status, created_at desc)` index, `updated_at` trigger | No anon access; admin read/update; inserts only via server service role |
| `news_posts` | PK UUID, `created_by` → `auth.users` | Unique slug regex, text length checks, published-date constraint, `(status, published_at desc)` index, trigger | Public: published only; admin: all |
| `events` | PK UUID | Unique slug, status enum, `(status, event_date)` index, trigger | Public: published only; admin: all |
| `gallery_categories` | PK UUID | Unique name/slug, sort order, `is_active` | Public: active only; admin: all |
| `gallery_images` | PK UUID, `category_id` → `gallery_categories` ON DELETE CASCADE, `created_by` → `auth.users` | Unique `storage_path`, alt-text check, `(category_id, is_published, sort_order)` index | Public: published **and** active category; admin: all |
| `academic_levels` | PK UUID | Unique slug, length checks, `updated_at` trigger | Public: published only; admin: all |
| `facilities` | PK UUID | `icon_key` check, `(is_published, sort_order)` index | Public: published only; admin: all |

Nine tables, three foreign keys, plus implicit unique/PK indexes. No views and
no junction tables. Minor enhancement not applied: a database-level allowlist
check for `intended_level` (currently validated by Zod in the server action).

### RLS and policy review

- RLS is enabled on all nine tables.
- Public policies use `TO anon, authenticated` with `status = 'published'`,
  `is_published` or `is_active` predicates. No `auth.role()` usage.
- Admin policies use `TO authenticated` **and** `is_admin()`/`is_super_admin()`;
  no stale JWT metadata or user-editable `user_metadata` is trusted.
- UPDATE policies include both `USING` and `WITH CHECK`, so a row cannot be
  reassigned to another owner.
- `is_admin()` and `is_super_admin()` are `SECURITY DEFINER` with
  `SET search_path = public, pg_temp`, `EXECUTE` revoked from `PUBLIC`/`anon`
  and granted only to `authenticated`/`service_role`.

### Storage and auth review

- Bucket `school-media`: 5 MB, JPEG/PNG/WebP, random UUID paths, admin-only
  writes; anon API reads restricted to approved/published media. Caveat: a
  `public = true` bucket is reachable by direct URL, so only approved images
  should ever be uploaded (section 4).
- Roles are stored in `admin_profiles`, looked up server-side on every request;
  hiding UI controls is never used as authorization. No public signup.
- First super admin can be established safely via the documented SQL procedure
  (section 6); no credentials are hardcoded.

### Missing configuration found and fixed in this pass

1. **Explicit Data API grants** — added `0005_explicit_grants.sql`.
2. **Node 22 requirement** — `package.json` engines raised from 20.9 to 22.
3. **CLI project config** — `supabase/config.toml` generated with
   `auto_expose_new_tables = false`.
4. **Settings page authorization** — now requires `super_admin`.
5. **Environment documentation** — publishable/anon key naming and
   server-only secret boundaries clarified in `.env.example`.

Remaining manual items: rotate the exposed keys, set Auth URLs, enable MFA/SMTP,
configure Vercel environment and Node version, add WAF rate limiting, and run
the live test plan.

---

## 1. Create the project

1. Sign in at <https://supabase.com/dashboard> and create a new project.
2. Choose a strong database password and store it in your password manager
   (you will need it once for `supabase link`).
3. Pick a region close to Kenya/East Africa for latency.
4. On the project creation screen, leave **"Automatically expose new tables"**
   **unchecked**. This project applies explicit grants in
   `supabase/migrations/0005_explicit_grants.sql`, which is required since
   Supabase enforced opt-in Data API exposure on **2026-10-30**.
5. Note the **Project Ref** (the 20-character suffix of the project URL).

Do **not** use a direct Postgres connection string in application code. The app
talks to Supabase through the Data API, Auth API and Storage API only.

---

## 2. Required project configuration

| Area | Setting | Value |
|---|---|---|
| Data API | Enable Data API | On (app uses `supabase-js`) |
| Data API | Automatically expose new tables | Off (explicit grants) |
| Auth | Email provider | Enabled |
| Auth | Allow new sign-ups | **Off** (staff are invited only) |
| Auth | Site URL | `https://<your-domain>` |
| Auth | Redirect URLs | `https://<your-domain>/admin/login`, plus local `http://localhost:3000/admin/login` for development |
| Storage | Bucket `school-media` | Created by migration `0003` |
| Postgres | Version | 15 or 17 (matches `supabase/config.toml` default 17) |
| Network | HTTPS | Enforced by Supabase; set `NEXT_PUBLIC_SITE_URL` to the HTTPS URL |

Recommended hardening: enable MFA for staff accounts, use a custom SMTP
provider for Auth emails, and set a shorter access-token lifetime for the
admin audience. Note that deleting a user does **not** invalidate existing
access tokens; sign the user out / revoke sessions first.

---

## 3. Apply migrations

The repository uses imperative migrations. CLI v3 (verified installed: v3.3.0)
targets the **local** stack by default. Hosted commands need `--remote`, and
unattended hosted changes need `--yes`.

```bash
cd "School website"

# One-time local CLI project configuration (already committed as supabase/config.toml)
# supabase init --yes

# Link the CLI to your hosted project (prompts for the DB password; never commit it)
supabase link --project-ref <PROJECT_REF>

# Preview the migrations that will run — do this first
supabase db push --remote --dry-run

# Apply 0001 schema, 0002 RLS, 0003 storage, 0004 seed, 0005 explicit grants
supabase db push --remote --yes

# Check advisories (fix any security warnings before launch)
supabase db advisors --remote --type security --level warn
```

Migration summary:

| File | Purpose |
|---|---|
| `0001_schema.sql` | Nine tables, UUID keys, enums, constraints, indexes, `updated_at` triggers |
| `0002_rls.sql` | RLS on all nine tables, public/published policies, admin policies, role helpers |
| `0003_storage.sql` | `school-media` bucket, public-read and admin-write policies |
| `0004_seed.sql` | Five gallery categories, six academic levels, four facilities, public settings |
| `0005_explicit_grants.sql` | **Required** PostgREST grants for anon/authenticated/service_role |
| `0006_set_updated_at_search_path.sql` | Security advisory fix: pinned `search_path` on the trigger function |
| `0007_curriculum_content.sql` | Editable academic stage/programme fields, `academic_programmes` table, RLS, grants and `school-media/academics/` policies |

If the dashboard SQL editor is preferred instead of the CLI, run the five files
in the order above and then verify with section 8.

### Regenerate typed database definitions

```bash
supabase gen types typescript --remote > src/types/database.ts
npm run typecheck
```

The checked-in `src/types/database.ts` mirrors the migrations; regenerate it
after any schema change and commit the result.

---

## 4. Storage bucket configuration

`0003_storage.sql` creates:

- Bucket: `school-media` (`public = true`, 5 MB limit, JPEG/PNG/WebP only).
- Folders used by the app: `branding/`, `campus/`, `learners/`, `classrooms/`,
  `teachers/`, `sports-events/`, `news/`.
- Policy `public_read_approved_media`: API reads allowed for branding/news and
  for gallery images whose DB row is published.
- Policy `admin_manage_school_media`: writes allowed only for authenticated
  users whose role resolves to admin via `public.is_admin()`.

**Important limitation:** a bucket marked `public = true` is accessible by
direct URL without a policy check. Upload paths are random UUIDs, so they are
not guessable, but the storage policy cannot hide an uploaded file once its
URL is known. Therefore:

- Only upload photographs that are already approved for publication.
- Obtain written permission before publishing identifiable learners.
- If strict "approved-only at the storage layer" is required, set the bucket
  to private and serve images through a signed-URL Route Handler. This is a
  deliberate design change and is **not** done automatically here.

Uploads are generated server-side with safe filenames, validated MIME types
and a 5 MB limit. The Next.js Server Action body limit is set to 6 MB to allow
multipart overhead.

---

## 5. Authentication configuration

1. **Authentication → Providers → Email:** enabled, confirm email on.
2. **Authentication → Users:** create the first staff user, or invite through
   `/admin/users` after the first super admin exists.
3. Disable public sign-ups. There is no self-registration route in the app.
4. Set Site URL and redirect URLs as in section 2.
5. Enforce strong passwords; enable MFA for staff.
6. Configure custom SMTP so invitation and recovery emails are deliverable.

Session behaviour: cookies are `HttpOnly`, `SameSite=Lax` and `Secure` in
production. `src/proxy.ts` refreshes sessions on `/admin` routes; role checks
are performed again on the server from `admin_profiles`, never from JWT
metadata supplied by the client.

---

## 6. First Super Admin

There is no hardcoded credential and no public admin registration. Create the
Auth user first (dashboard → Authentication → Users → Add user), then run this
in the SQL editor, replacing the email:

```sql
insert into public.admin_profiles (id, display_name, role)
select id, 'School Administrator', 'super_admin'
from auth.users
where email = 'admin@example.com'
on conflict (id) do update
  set role = excluded.role,
      display_name = excluded.display_name;
```

Verify:

```sql
select p.display_name, p.role, u.email
from public.admin_profiles p
join auth.users u on u.id = p.id
where p.role = 'super_admin';
```

Expected: one row with the intended email and role `super_admin`.

Additional staff are invited from `/admin/users`. That flow calls the Supabase
admin API server-side with the service-role key, then inserts a row into
`admin_profiles` with the chosen role. `super_admin` is required to access that
page and mutation.

---

## 7. Environment variables

Set these in `.env.local` for local work and in the Vercel dashboard for hosted
environments. Full descriptions are in `.env.example`.

**Public (safe for browser):**

| Variable | Notes |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production HTTPS URL. Never leave this at `localhost` in production. |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | New projects (`sb_publishable_…`). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Legacy alternative; the app accepts either key name. |
| `NEXT_PUBLIC_SENTRY_DSN` | Optional error monitoring. |

**Server-only secrets:**

| Variable | Notes |
|---|---|
| `SUPABASE_SERVICE_ROLE_KEY` | Bypasses RLS. Required for enquiry inserts and admin invites. Never prefix with `NEXT_PUBLIC_`. |
| `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` | Build-time source-map upload only. |

The Postgres connection string and database password are **not** application
environment variables. Do not add them.

Rotate the service-role key in the Supabase dashboard if it was ever exposed
outside a trusted channel, then update Vercel and `.env.local`.

---

## 8. Database verification procedures

Run in the SQL editor (or via `supabase db query --remote` on CLI v2.79+).

**RLS enabled on all nine tables** — every row must show `true`:

```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
order by tablename;
```

**Policies present** — expect 18+ rows:

```sql
select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public'
order by tablename, policyname;
```

**Explicit grants (Data API exposure)** — must show `select` for anon on the six
public tables and the expected grants for authenticated/service_role:

```sql
select table_name, grantee, string_agg(privilege_type, ', ' order by privilege_type) as privileges
from information_schema.role_table_grants
where table_schema = 'public' and grantee in ('anon','authenticated','service_role')
group by 1, 2 order by 1, 2;
```

A `42501 permission denied` error from `supabase-js` means a grant from
`0005_explicit_grants.sql` was not applied — re-run that migration.

**Seed data:**

```sql
select 'gallery_categories' as item, count(*) from public.gallery_categories
union all select 'academic_levels', count(*) from public.academic_levels
union all select 'facilities', count(*) from public.facilities
union all select 'site_settings', count(*) from public.site_settings;
```

Expected: 5, 6, 4, 6.

**Storage:**

```sql
select id, public, file_size_limit, allowed_mime_types
from storage.buckets where id = 'school-media';
```

Expected: public `true`, limit `5242880`, three image MIME types.

**Helper function privileges** — `is_admin()` / `is_super_admin()` must not be
executable by `anon` or `PUBLIC`:

```sql
select proname, grantee, privilege_type
from information_schema.routine_grants
where routine_schema = 'public' and proname in ('is_admin','is_super_admin')
order by proname, grantee;
```

Also run `supabase db advisors --remote --type security` and resolve any
warnings before launch.

---

## 9. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `42501 permission denied for table …` | Missing Data API grant after 2026-10-30 | Apply `0005_explicit_grants.sql` |
| Public news/gallery empty with data in DB | RLS policy missing or rows not `published`/`is_published`; or env vars unset | Check `pg_policies`, row status and env; see health endpoint |
| `Invalid API key` / auth errors | Wrong key name or stale rotated key | Set `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or anon key) and re-use the rotated service-role key |
| Admin login loops back to login | Site URL / redirect URLs wrong, or cookies blocked | Configure Auth URLs; confirm HTTPS and browser cookie settings |
| Random logout on admin pages | Session not refreshed | Ensure `src/proxy.ts` exists and its matcher covers `/admin/:path*` |
| Enquiry form says "temporarily unavailable" | `SUPABASE_SERVICE_ROLE_KEY` missing | Set server-only key; restart app |
| Upload returns 413 | Body larger than Server Action limit | Confirm `experimental.serverActions.bodySizeLimit` is `6mb` and image ≤ 5 MB |
| Uploaded image not shown | `is_published = false`, or unsafe/corrupt path | Publish the image in `/admin/gallery`; paths must be `folder/<uuid>.<ext>` |
| `next/image` rejects Supabase URL | `NEXT_PUBLIC_SUPABASE_URL` absent at **build** time | Set it in Vercel build environment and redeploy |
| Canonical/sitemap URLs point to localhost | `NEXT_PUBLIC_SITE_URL` unset in production | Set it to the HTTPS domain and redeploy |
| Content-admins can see settings | Fixed in this preparation pass | Settings page now requires `super_admin` |

If a fix is applied to the database schema, regenerate types and run
`npm run lint && npm run typecheck && npm run test && npm run build` again.
