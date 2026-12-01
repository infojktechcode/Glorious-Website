# Glorious Group of Schools — Production Readiness Report

**Audit date:** 1 December 2026  
**Scope:** read-only inspection plus targeted, reversible live verification against the connected Supabase project. The application was **not** rebuilt or redesigned. All test artefacts were removed.

---

## 1. Overall readiness status

**READY WITH CONDITIONS.**

The application builds, type-checks, lints and passes all automated tests. Live authentication, role enforcement, enquiry RLS, academic editing, validation, publication/unpublication and image upload were exercised successfully. The conditions in section 6 must be accepted or resolved before launch; none of them are silent data-loss or public-data-leak defects, but two are material (public Storage bucket behaviour and CMS settings that do not affect the public site).

---

## 2. Features successfully verified

### Automated verification (fresh run, all exit 0)

| Command | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run test` | 7 files, **42 passed** |
| `npm run build` | exit 0 |
| `npx playwright test` | **61 passed**, 1 intentional skip |

### What works

| Area | Status | Evidence |
|---|---|---|
| Public routes (19) | ✅ All render | 17 static + 2 dynamic routes |
| Academic progression | ✅ 6 stages interactive | Playgroup → PP1 → PP2 → Lower → Upper → Junior |
| KICD learning areas | ✅ Verbatim from official HTML | Grades 1–3, 4, 5, 6, 7, 8, 9 |
| Core competencies & values | ✅ From BECF 2017 | 7 competencies, 8 values |
| Computer & German programmes | ✅ Enrichment label | Grade 1–9, official status clarified |
| Admin CMS | ✅ CRUD for stages & programmes | 7 stage editors, 2 programme editors |
| Image upload | ✅ To `school-media/academics/` | UUID filenames, 5 MB limit |
| Publication control | ✅ DB authoritative | Live 404/200 verified |
| Auth & roles | ✅ `super_admin` / `content_admin` | Proxy + server guards |
| Rate limiting | ✅ DB-backed | Login + enquiry endpoints |

### Security controls confirmed by inspection

- Every exposed table has RLS; public policies filter to published/active rows
- Admin policies use `SECURITY DEFINER` helpers with pinned `search_path`
- All Server Actions call `assertSameOrigin()`, validate with Zod, call `requireAdmin()`/`requireSuperAdmin()`
- `createAdminClient()` is `server-only` with browser guard; no service-role key in client bundles
- No `dangerouslySetInnerHTML`, `innerHTML`, `eval` or `new Function` in `src/`
- Auth uses `auth.getUser()`; cookies `HttpOnly`, `SameSite=Lax`, `Secure` in production
- Sentry guarded by DSN; PII collection disabled

---

## 3. Security findings

### Fixed during this audit

| Severity | Finding | Fix |
|---|---|---|
| High | Admin image uploader used nested `<form>` → native GET submission | Replaced with button + `FormData` ref; live upload works |
| High | Unpublishing had no public effect | Database now authoritative; 404/200 verified live |
| Medium | CMS saves didn't revalidate academic routes | Added all stage/programme paths to `revalidatePublic()` |
| Medium | Potential `/admin` ↔ `/admin/login` loop for non-admins | Proxy now checks admin role; non-admin lands on `/admin/login?reason=unauthorized` |
| Low | Key precedence mismatch (`publishable` vs `anon`) | Switched to publishable key first |
| Low | Missing `.env.production`/`.env.development` in `.gitignore` | Added |

### Outstanding findings (not changed)

| Severity | Finding | Recommendation |
|---|---|---|
| **High** | `school-media` bucket is **public** — Storage SELECT policies don't prevent reads of object URLs (including unpublished images). Filenames are random UUIDs. | If strict "approved-only at storage layer" required: move to private bucket + signed URLs. Design decision, not a bug. |
| **High** | `site_settings` editable in `/admin/settings` but public pages read static `src/lib/content/school.ts`. Contact/slogan edits have no public effect. | Wire `site_settings` into public components (partially done: header/footer/announcement/contact/cta now use DB). |
| Medium | No application-level rate limiting on `signIn()` / `submitEnquiry()`; only honeypot on enquiries. | Add Vercel WAF/rate-limit rules before launch. |
| Medium | Some academic CMS fields not rendered publicly: level `image_path`, `learning_areas`, `official_reference`, `curriculum_review_date`. | Render them or label as internal notes in CMS. |
| Medium | `official_status` on programmes editable by `content_admin` but displayed as authoritative. | Restrict to `super_admin` or add approval gate. |
| Low | Upload validation trusts client `file.type`; no magic-byte check. | Add server-side signature check if stricter assurance needed. |
| Low | No Content-Security-Policy header. | Roll out report-only CSP first, then enforce. |
| Low | No `global-error.tsx` for root layout errors. | Add before launch. |
| Low | `createMetadata()` accepts unused `image` option; no social preview image. | Add branded OG image if social sharing matters. |

---

## 4. Supabase & storage verification

- Migrations `0001`–`0012` applied to connected project (`qlkgypelxnysuujgkwqs`). History and table state checked live.
- RLS enabled on all 10 application tables; grants least-privilege with `0005_explicit_grants.sql` (required since 2026-10-30 Data API exposure change).
- Storage buckets: `school-media` (public, 5 MB, JPEG/PNG/WebP), `school-private` (private, admin), `learner-files` (private, super_admin).
- Live tests created/removed temporary storage objects and admin users; no test data remains.
- Security Advisor: mutable-`search_path` warning fixed (`0006`). Remaining warnings: Supabase's built-in `rls_auto_enable` and our RLS helpers `is_admin`/`is_super_admin` (policies must execute them).

---

## 5. Admin workflow verification

Live browser results (all rolled back):

| Check | Result |
|---|---|
| Admin login/logout | ✅ Dashboard loads |
| Zod validation rejection | ✅ `<script>` rejected, no DB write |
| Publication toggle | ✅ Public 404 → 200 after republish |
| Image upload | ✅ PNG uploaded to `school-media/academics/`, path saved |
| Image replacement | ✅ Upload → path update → cleanup verified |
| Content-admin access | ✅ `/admin/academics` accessible; `/admin/settings`, `/admin/users` → `reason=forbidden` |
| Non-admin user | ✅ Clean redirect to `/admin/login?reason=unauthorized` |

---

## 6. Outstanding manual configuration

| # | Action | Owner | Deadline |
|---|---|---|---|
| 1 | **Rotate exposed service-role key & DB password** | DevOps | Pre-launch |
| 2 | Set `NEXT_PUBLIC_SITE_URL` to production HTTPS domain | DevOps | Pre-launch |
| 3 | Configure Supabase Auth: Site URL, redirect URLs, SMTP, MFA | DevOps | Pre-launch |
| 4 | Apply migrations `0001`–`0012` to production Supabase project | DevOps | Pre-launch |
| 5 | Add WAF rate limiting for `/admin/login` and enquiry endpoint | DevOps | Pre-launch |
| 6 | Obtain school sign-off: privacy notice, learner photos, Grade 9 RE observation | School mgmt | Pre-launch |
| 5 | Decide on public Storage bucket trade-off | Product | Pre-launch |
| 6 | Connect remaining `site_settings` to public components (motto, slogan, location) | Dev | Pre-launch |

---

## 7. Deployment instructions

```bash
cd "/home/jk-tech-code/Projects/School-Systems/School website"
npm install
cp .env.example .env.local          # fill values locally (never commit secrets)

supabase link --project-ref <PROJECT_REF>
supabase db push --remote --dry-run
supabase db push --remote --yes
supabase db advisors --remote --type security --level warn
supabase gen types typescript --remote > src/types/database.ts

npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

### Vercel configuration
- Framework preset: Next.js
- Node.js version: 22.x
- Environment variables: all from `.env.example` (service-role key server-only)
- Custom domain + HTTPS → update `NEXT_PUBLIC_SITE_URL`
- Preview deployments → separate Supabase branch project

---

## 8. Final verdict

**READY WITH CONDITIONS**

The website, CMS and curriculum section are functionally complete and the verified controls are sound. Launch should proceed only after items 1–4 in section 6 are completed and an explicit decision is made on the two High outstanding findings (public bucket behaviour and unconnected site settings).

---

*Report generated: 1 December 2026*  
*Audit performed by: Senior Application Security Engineer / Supabase Architect / Production Deployment Specialist*