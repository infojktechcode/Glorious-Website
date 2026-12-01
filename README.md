# Glorious Group of Schools — Website

A Next.js App Router website with a public school site and a Supabase-backed
admin CMS. The specification lives in
`GLORIOUS_SCHOOL_WEBSITE_PROJECT_PLAN (1).md`; `IMPLEMENTATION_PLAN.md` records
the implementation decisions.

Deployment preparation documents: `SUPABASE_SETUP.md` (project, migrations,
auth, first admin, verification), `LIVE_INTEGRATION_TEST_PLAN.md` (tests to run
once credentials exist) and `PRODUCTION_READINESS.md` (findings and checklist).

## What is implemented

- 19 public routes: home, about, academics (overview, five stages, Computer
  Studies and German Language), admissions, facilities, school life, learner
  wellbeing, news, gallery, contact, privacy.
- Kenyan CBC/CBE curriculum presentation with KICD source references, learning
  areas by grade, seven core competencies, values and an interactive six-step
  progression. Research is recorded in `docs/curriculum/kicd/README.md` and
  `docs/curriculum/research/curriculum-content-review.md`.
- Five designed, labelled image placeholders that are automatically replaced
  by approved photos when an admin publishes one in that category.
- Admissions enquiry form with server-side Zod validation, honeypot, consent,
  inline errors, duplicate-submit prevention and secure server-side storage.
- Admin CMS: login/logout, dashboard, enquiry status workflow, news and event
  CRUD with draft/published states, gallery upload and ordering, facilities and
  academic description editing, public settings and super-admin user invites.
- Supabase PostgreSQL migrations with RLS on every exposed table, storage
  policies, SSR cookie sessions, role checks on every mutation, Zod validation
  and Sentry error monitoring (opt-in via DSN).
- Unique metadata per page, Open Graph, sitemap, robots, semantic HTML, visible
  focus states, keyboard skip link and responsive layouts.

**Deliberate omission:** the weekly meal menu and the opening-day meal promotion
were removed by instruction. `/school-meals` publishes only the balanced-diet
statement.

## Technology

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn-style UI
primitives on Radix, Lucide, Zod, React Hook Form, `@supabase/ssr`,
`supabase-js`, Sentry, Vitest and Playwright. No local database, Prisma or
separate API server.

## Local setup

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>. The public site works with no Supabase
configuration; Supabase-backed features show an honest "not configured" state
instead of fake data.

### Environment variables

| Variable | Purpose | Exposure |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, redirects, sitemap | public |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL | public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or `...PUBLISHABLE_KEY`) | Public key | public |
| `SUPABASE_SERVICE_ROLE_KEY` | Enquiry inserts and admin invites | **server only** |
| `NEXT_PUBLIC_SENTRY_DSN` | Error monitoring | public |
| `SENTRY_ORG` / `SENTRY_PROJECT` / `SENTRY_AUTH_TOKEN` | Source-map upload at build | build only |

Never prefix the service-role key with `NEXT_PUBLIC_`, and never commit
`.env.local`.

## Supabase setup

1. Create a Supabase project and copy its URL and public key into `.env.local`.
2. Apply the migrations in order. CLI v3 targets the local stack by default, so
   hosted commands need `--remote` and unattended changes need `--yes`:

   ```bash
   supabase link --project-ref <project-ref>
   supabase db push --remote --dry-run
   supabase db push --remote --yes
   supabase db advisors --remote --type security
   ```

   Files: `0001_schema.sql` (tables), `0002_rls.sql` (policies/role helpers),
   `0003_storage.sql` (bucket/policies), `0004_seed.sql` (approved data),
   `0005_explicit_grants.sql` (**required** Data API grants since 2026-10-30),
   `0006_set_updated_at_search_path.sql` (security advisory fix) and
   `0007_curriculum_content.sql` (editable academic stage/programme content).
   See `SUPABASE_SETUP.md` for the full procedure and verification queries.

3. Generate types after changing the schema:

   ```bash
   supabase gen types typescript --remote > src/types/database.ts
   ```

   The checked-in type file mirrors the migrations.

4. Enable email auth in Supabase. There is no public signup.

### First administrator

Create the user in the Supabase dashboard (Authentication → Add user), then run
this in the SQL editor, replacing the email:

```sql
insert into public.admin_profiles (id, display_name, role)
select id, 'School Administrator', 'super_admin'
from auth.users
where email = 'admin@example.com'
on conflict (id) do update
  set role = excluded.role, display_name = excluded.display_name;
```

Subsequent admins are invited from `/admin/users` by a super admin. The invite
flow calls the Supabase admin API server-side and assigns a role in
`admin_profiles`.

### Verifying RLS

As an anonymous client you should see no enquiries, no admin profiles, and only
published news/events/images. A quick SQL check in the SQL editor:

```sql
select tablename, rowsecurity from pg_tables where schemaname = 'public';
```

Every listed table must show `rowsecurity = true`.

## Branding and images

- The official logo is copied unmodified from `School logo.jpeg` to
  `public/images/branding/school-logo.jpg` and used in the header, footer, hero,
  about page and admin shell. Favicons were derived from it.
- Brand tokens are in `src/app/globals.css`.
- The five placeholder categories and their aspect ratios are defined in
  `src/lib/content/gallery-categories.ts` and rendered by
  `src/components/shared/image-placeholder.tsx`.
- Upload approved photos in `/admin/gallery`. Uploads are restricted to JPEG,
  PNG and WebP, 5 MB maximum, with generated filenames and required alt text.
  Publishing an image replaces its placeholder on the public gallery.

## Commands

```bash
npm run dev        # development server
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run test       # Vitest unit + integration
npm run test:e2e   # Playwright (starts dev server)
npm run build      # production build
npm run check      # lint + typecheck + test + build
```

## Deployment

1. Push the repository to GitHub and import it into Vercel.
2. Set the environment variables in the Vercel dashboard (production and
   preview). Never put secrets in the repository.
3. Apply migrations and seed data to the production Supabase project and verify
   RLS and storage policies.
4. Configure the production site URL and HTTPS, then verify sitemap, robots,
   enquiry delivery, admin login and Sentry.
5. Add an Edge/WAF rate limit for `/admin/login` and enquiry submissions before
   launch. Next Server Actions already check origin; the application also
   performs an explicit `Origin`/`Host` check and uses `SameSite=Lax`, HttpOnly
   cookies.

## Security notes

- No `dangerouslySetInnerHTML`: CMS body text is plain text split into
  paragraphs by React, so stored HTML cannot execute.
- No SQL string interpolation is used; queries use the Supabase builder and
  fixed SQL in migrations. Role helpers are `SECURITY DEFINER` with a pinned
  `search_path` and are executable only by authenticated users.
- Every mutation verifies the session and role on the server. Hiding a UI
  control is never used as authorization.
- The service-role client is guarded by `server-only` and a browser check.
- Sentry is configured with `userInfo: false`, cookie/body/query collection
  disabled, and logs contain only error codes — never enquiry content.

## Assumptions and outstanding requirements

- Contact numbers are displayed exactly as supplied; WhatsApp links are omitted
  until the school confirms which numbers are WhatsApp-enabled.
- The privacy notice is explicitly marked as a draft for school review. Consent
  wording, retention periods and Kenyan data-protection obligations must be
  approved before launch.
- Detailed academic pages use only supplied/structural facts; programme
  descriptions, facilities and settings are editable by staff.
- No map coordinates, social links, staff names, fees, dates, results or
  testimonials were invented.
- Written permission is required before publishing identifiable learner
  photographs.

## Troubleshooting

### Hydration mismatch warning mentioning `bis_skin_checked`, `bis_register` or `__processed_...`

This is **not an application bug**. Those attributes are injected into the DOM
by the **Urban VPN Proxy** browser extension (Chrome extension ID
`eppiocemhmnlbhjplcgkofciiegomcon`, also seen as `eppio…` in logs) before React
hydrates. The extension rewrites page markup, so React sees client attributes
that were not present in the server HTML.

Fix it in the browser, not the code:

1. Open `chrome://extensions` and turn off / remove **Urban VPN Proxy**.
2. Reload the page. Use an incognito window or a clean Chrome profile to
   confirm — with extensions disabled there are zero hydration errors on the
   public pages and `/admin/login`.
3. Do **not** add `suppressHydrationWarning` to work around this. It only masks
   a subset of the injected attributes and would hide genuine hydration bugs.

The same warning can be produced by any extension that mutates the DOM before
hydration (dark-mode, ad-block or "skin" extensions). The identifying clue is
always an attribute that does not exist in the application source.

## Launch checklist

See section 7 of the specification. At minimum: verify logo, contacts and
placeholder categories; confirm enquiries arrive; confirm role separation;
apply and test RLS/storage policies; run lint, typecheck, tests and production
build; obtain privacy and photograph approvals from the school.
