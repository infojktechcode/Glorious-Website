# Glorious Group of Schools — Implementation Plan

**Source of truth:** `GLORIOUS_SCHOOL_WEBSITE_PROJECT_PLAN (1).md` (the file physically present in the repo root; the task text refers to it without the `(1)` suffix). All school facts come from that document and from the task instructions. No school detail is invented.

**Status at time of writing:** greenfield directory. No `package.json`, no source files, no git repository. Only the specification and the official logo (`School logo.jpeg`, 1024×1024) exist. Nothing is being overwritten.

---

## 0. Binding engineering rules (from the owner)

These apply to every line of code written in this project and take precedence over speed:

1. **Cyber-security audit on every change** — before writing code, check for:
   - **SQL injection:** no concatenated/interpolated SQL; only Supabase PostgREST builders or parameterized `SECURITY DEFINER` RPCs with a pinned `search_path`; migrations reviewed for unsafe dynamic SQL.
   - **XSS:** no `dangerouslySetInnerHTML`, no raw HTML from the CMS; all content rendered as React-escaped text with explicit paragraph splitting; image URLs restricted to our own Storage bucket; CSP tested before launch.
   - **CSRF:** rely on Next.js Server Actions' same-origin check plus explicit `Origin`/`Host` verification on Route Handlers; Supabase SSR cookies `HttpOnly`, `Secure` in production, `SameSite=Lax`; admin mutations additionally require a server-side session + role check (a forged request without a valid session cannot mutate).
   - Prefer secure coding standards over delivery speed. Never weaken RLS, storage policies or authorization to make a test pass.
2. **Senior-architecture standard** — clean code and SOLID: small single-purpose modules, dependency inversion via typed interfaces (data access behind `lib/supabase/*`, validation behind `lib/validations/*`), no duplicated validation/business logic, descriptive names, explicit error types. If a component or module becomes too complex, refactor it before adding features.

---

## 1. Explicit decisions / overrides

| # | Decision | Reason |
|---|----------|--------|
| D1 | **No weekly meal menu** — no `meal_menu` table, no admin menu editor, no `/school-meals` menu table. `/school-meals` becomes a concise balanced-diet / learner-wellbeing page. | The task instructions explicitly remove the "removed weekly meal menu" and the "free opening-day meal promotion". This overrides spec §2.9, §3.10, master prompt K and M. Documented here so the deviation is visible. |
| D2 | **No "free opening-day meal" promotion anywhere.** "Free Fun Day" (a verified programme) is kept; it is not a meal promotion. | Task instruction. |
| D3 | Supabase credentials are absent. The application must run, build and be testable without them. Public content uses approved, typed constants; Supabase-backed features (enquiries, news, events, gallery, settings, auth) are enabled when env vars are set and otherwise return an honest "not configured" state — never fake data. | No secrets in repo; "keep app runnable". |
| D4 | Next.js 16 App Router, React 19.3, Tailwind CSS 4, TypeScript 5.9 (not the bleeding-edge TS 7, to avoid toolchain incompatibility), Zod 4, `@supabase/ssr` 0.12 with cookie-based sessions, `proxy.ts` (Next 16 name for middleware), async `cookies()`/`params`. | Verified against current Context7 docs for Next 16 and Supabase SSR. |
| D5 | shadcn/ui components are authored locally in `src/components/ui` on Radix primitives + `class-variance-authority`, rather than running the shadcn CLI against a blank repo. | Same result, fewer moving parts, no generated churn. |
| D6 | Rich text is stored/rendered as **plain text with paragraph breaks**, never raw HTML. | Prevents stored XSS in news/events/settings without adding a sanitizer dependency. |
| D7 | Enquiry anti-spam: required-consent + honeypot + duplicate-submit lockout in the form. Platform-level rate limiting is a documented launch requirement (see Risks). | Honest: an in-process rate limiter is ineffective on serverless. |
| D8 | First admin provisioned by documented server-side SQL/CLI procedure; no hardcoded credentials and no public signup. | Spec §3.5/§3.8. |

---

## 2. Architecture

```
Browser
  │  public pages (Server Components) ──► static approved content module
  │                                   ──► Supabase (published news/events/gallery/settings)
  │  enquiry form (Client) ──► Server Action ──► Zod ──► Supabase insert (service role)
  └──── admin (Client + Server Components) ──► proxy.ts session refresh + route guard
                                          ──► server-side role check (admin_profiles)
                                          ──► Server Actions ──► Supabase DB / Storage
```

- **Presentation:** App Router, RSC by default; Client Components only for mobile nav, forms, admin tables and dialogs.
- **Application:** Server Actions for all mutations; route handler for health/Sentry checks only. Zod on every input. Consistent loading/empty/error/success states.
- **Data:** Supabase PostgreSQL with RLS on all exposed tables; Supabase Auth for admins; Supabase Storage bucket `school-media`; committed SQL migrations and seed.
- **Observability:** Sentry (`@sentry/nextjs`) configured via env DSN; structured logs with no PII.
- **Delivery:** Vercel. No Express, Prisma, Redis, queues, local DB, or extra runtimes.

---

## 3. Folder structure

```
public/images/branding/school-logo.jpg   (official artwork, unmodified)
src/
  app/
    (public)/  page, about, academics/{,playgroup,pre-primary,lower-primary,
               upper-primary,junior-school}, admissions, facilities,
               school-life, school-meals, news/{,[slug]}, gallery, contact,
               privacy
    admin/login, admin/(protected)/{page,enquiries,news,events,gallery,
               facilities,academics,settings,users}
    api/health/route.ts
    layout.tsx, not-found.tsx, error.tsx, sitemap.ts, robots.ts, globals.css
  components/
    ui/          button, input, textarea, label, select, card, badge,
                 form-field, alert, table
    layout/      site-header, site-footer, announcement-bar, mobile-nav,
                 admin-shell, page-hero, section-heading, container
    shared/      image-placeholder, content-card, cta-banner, contact-strip,
                 breadcrumbs, empty-state, status-badge
    home/        hero, quick-facts, learning-journey, why-glorious,
                 enrichment-section, programmes-section, gallery-preview
    academics/   level-card, level-detail
    admissions/  enquiry-form
    news/        post-card
    admin/       admin-nav, enquiry-table, content-editor, media-uploader
  features/
    enquiries/   actions.ts, schema.ts
    content/     actions.ts, queries.ts
    gallery/     actions.ts, queries.ts
    news/        actions.ts
  lib/
    supabase/    client.ts, server.ts, admin.ts, config.ts, types.ts
    auth/        roles.ts, guards.ts
    validations/ enquiry.ts, common.ts
    seo/         metadata.ts
    content/     school.ts, levels.ts, facilities.ts, gallery-categories.ts
    utils.ts
  types/         database.ts, index.ts
supabase/migrations/  0001_schema.sql, 0002_rls.sql, 0003_storage.sql, 0004_seed.sql
tests/unit/, tests/integration/, tests/e2e/
.env.example, README.md, package.json, tsconfig.json, next.config.ts,
postcss.config.mjs, eslint.config.mjs, vitest.config.ts, playwright.config.ts
```

---

## 4. Development phases

### Phase 0 — Discovery ✅
- Read full spec, inspect directory/tooling, verify Node 22/npm/pnpm, confirm logo is a 1024×1024 JPEG, confirm no credentials, resolve the spec filename discrepancy, record overrides above.

### Phase 1 — Foundation
1. `package.json` with pinned compatible versions; install only what is needed.
2. TS, Next, Tailwind 4, PostCSS, ESLint flat config, Vitest, Playwright configs.
3. Design tokens in `globals.css` (green `#078C45`, navy `#124B83`, deep navy `#0B2F55`, gold `#D9AD37`, soft `#F6F8FA`, body `#263445`), fluid type scale, focus-visible styles, reduced-motion support.
4. Copy logo to `public/images/branding/school-logo.jpg`; generate `favicon` from it with ImageMagick (no artwork alteration).
5. Root layout, SEO defaults, header/announcement bar/footer, mobile nav, `not-found`, `error`.
6. `ImagePlaceholder` with the five exact categories, Lucide icons, compact/large variants, correct aspect ratios, accessible text.
7. Approved-content constants (names, levels, motto, contacts, facilities, programmes).

**Exit:** `npm run dev` renders a branded shell with working navigation; lint/typecheck clean; no Supabase required.

### Phase 2 — Public website
Build all 17 public routes in the specified order, with supplied wording only:
- Home sections 1–14 from §2.5 / master prompt F.
- Academics overview + five level pages; Grades 1–9 computer **and** German lessons featured.
- Facilities (TV Learning Centre, CCTV, nurse station/first aid, guidance & counselling).
- School life (German Trip, Free Fun Day, sports, extracurricular — no dates).
- `/school-meals`: balanced diet only (D1).
- News list/detail from Supabase published posts with empty state.
- Gallery: five labelled placeholders, upgraded to approved photos if present.
- Admissions form + contact + privacy notice (marked as requiring school review).

**Exit:** every public route renders at 375px / 768px / 1440px; no fabricated facts.

### Phase 3 — Backend & security
1. Migrations: `admin_profiles`, `site_settings`, `admissions_enquiries`, `news_posts`, `events`, `gallery_categories`, `gallery_images`, `academic_levels`, `facilities` (+ supporting indexes/constraints/triggers). **No meal_menu (D1).**
2. RLS: anon read only `published` rows; no anon access to enquiries/profiles/private settings; inserts only via server action with service role; admin reads via server-side role check. Helper SQL functions marked `SECURITY DEFINER` with `SET search_path` where needed.
3. Storage bucket `school-media` with folders and policies: public read only for approved media; writes only authenticated admins with role check enforced server-side; service role used for uploads.
4. Typed DB interface (`src/types/database.ts`) maintained by hand to match migrations; document `supabase gen types typescript` as the generation command.
5. Supabase SSR clients: browser, server (cookies `getAll`/`setAll`), route handler, service-role admin client (server-only guard).
6. `proxy.ts`: refresh auth session on admin routes; redirect unauthenticated users.
7. Zod schemas for enquiry, news, events, gallery upload, settings, status changes; shared error shape.

**Exit:** migration files reviewed; no secret in source; every mutation validates and authorizes server-side.

### Phase 4 — Admin CMS
- Login/logout; protected layout with DB role lookup (`super_admin`, `content_admin`) on every request.
- Dashboard: new-enquiry count, recent activity links.
- Enquiries: list, filter by status, detail, status transition.
- News and events: create/edit/draft/publish/unpublish/delete.
- Gallery: category-aware upload (MIME allowlist, ≤5 MB, generated filenames, required alt text), caption/order/publish/delete; placeholder is replaced automatically when an approved photo is published.
- Facilities & academic descriptions: edit approved wording.
- Settings: contact details, slogans, announcement strip.
- Users: super-admin-only invite + role assignment (service role).
- Explicit "Supabase not configured" screens for all admin routes when env vars are missing (D3).

**Exit:** unauthenticated and `content_admin` users are rejected server-side from super-admin-only actions; no published-state leaks.

### Phase 5 — Quality
- Vitest: Zod schemas, role helpers, content constants, placeholder mapping, formatting utils, SQL policy assertions (string-level checks).
- Playwright: all public routes, desktop/mobile nav, form validation & error states, 404, keyboard focus, gallery placeholders, unauthorized admin redirect, configured-mode tests skipped with a clear reason when credentials are absent.
- Run `lint`, `typecheck`, `test`, `test:e2e` (where possible), `build`. Fix every real failure.
- Accessibility pass: landmarks, heading order, alt text, labels, error announcements, reduced motion.
- Secure headers: add CSP-sensitive config only after verifying it does not break Next/Vercel; document staged rollout.

### Phase 6 — Documentation & handover
- `README.md`: setup, env vars, Supabase project + migrations, type generation, first-admin provisioning, local dev, tests, deployment, logo installation, replacing placeholders, privacy-review obligations, launch checklist, assumptions/outstanding items.
- Final report: features, files changed, commands actually run, actual results, remaining tasks.

---

## 5. Testing strategy

| Layer | Tool | Coverage |
|-------|------|----------|
| Unit | Vitest | Schema validation (valid/invalid), role matrix, content invariants, placeholder categories/aspect ratios, slug generation, utility functions |
| Integration | Vitest + mocked Supabase client | Public-read query filtering, draft/published visibility, enquiry insert mapping, upload filename/MIME rules, auth guard decisions |
| E2E | Playwright | Public routes + nav, mobile menu, admissions validation and config-degraded error, gallery placeholders, 404, keyboard navigation, admin redirect when unauthenticated |
| Manual/security | Checklist | RLS policies applied, storage policies, secret scan, role escalation attempts, consent wording review |

Tests never assert invented school data and never depend on live credentials.

---

## 6. Deployment strategy

1. Vercel project linked to GitHub repo; framework preset Next.js.
2. Env vars in Vercel dashboard only: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or publishable key), `SUPABASE_SERVICE_ROLE_KEY` (server-only), `NEXT_PUBLIC_SENTRY_DSN`.
3. Apply migrations via Supabase CLI or SQL editor; run seed; verify RLS enabled on all tables.
4. Create `school-media` bucket and apply storage policies from migration.
5. Provision first `super_admin` using documented SQL/CLI procedure; enable email auth; enforce strong password policy.
6. Verify preview deployment → production promotion; confirm HTTPS, canonical URL, sitemap, robots, Sentry, and that enquiries are not publicly readable.
7. Obtain school sign-off on privacy/consent wording and on any uploaded learner photographs.

---

## 7. Risks & outstanding requirements

- **Credentials absent:** Supabase-backed flows cannot be exercised end-to-end here. They are implemented and unit-tested with mocks; E2E config-dependent tests are reported as skipped, not passed.
- **Rate limiting:** implement at hosting/WAF level (Vercel) or Supabase edge before launch; an in-process limiter is not reliable on serverless.
- **Privacy:** consent wording and privacy notice require school/legal review under applicable Kenyan data-protection law, especially because the site concerns children.
- **Photographs:** placeholders only. Written consent/permission required before publishing identifiable learners.
- **Logo:** supplied as JPEG; copied unmodified to `public/images/branding/school-logo.jpg` (D5 in spec §6 permits retaining `.jpg`).
- **Verified contact numbers:** spec asks to confirm which numbers are WhatsApp-enabled. No WhatsApp links are rendered until confirmed.
- **Meal menu:** deliberately omitted per task instruction (D1); if the school later wants it, that is a new approved scope.
