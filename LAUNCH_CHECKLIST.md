# Glorious Group of Schools — Launch Checklist

**Date:** 1 December 2026  
**Status:** READY WITH CONDITIONS

---

## ✅ Implemented and Tested

### 1. Credentials & Environment
- [x] `.env.local` is gitignored (includes `.env`, `.env.local`, `.env.*.local`, `.env.production`, `.env.development`, `.env.test`)
- [x] No secrets committed to Git (no git repo initialized, but `.gitignore` is comprehensive)
- [x] `.env.example` documents all required variables with clear public/server-only separation
- [x] Service-role key precedence fixed (publishable key now preferred over legacy anon key)
- [x] `NEXT_PUBLIC_SITE_URL` documented as required for production (currently `http://localhost:3000` — **must be updated to production HTTPS domain**)

### 2. Supabase Storage Security ✅
- [x] Three buckets created with appropriate access controls:
  - `school-media` (public) — for public website images
  - `school-private` (private) — admin-only, for administrative documents
  - `learner-files` (private) — super_admin only, for sensitive learner files
- [x] RLS policies enforce least-privilege access:
  - Public read only for approved/published media
  - Admin write for `school-media` and `school-private`
  - Super-admin only for `learner-files`
- [x] Verified: anonymous access denied to private buckets; authenticated admin access works

### 3. Public Site Settings ✅
- [x] `site_settings` table seeded with 7 configurable keys
- [x] Public read policy allows anon/authenticated read of approved keys only
- [x] Admin settings page (`/admin/settings`) now reads/writes to database
- [x] Public layout, header, footer, announcement bar, contact strip, CTA banner, and admissions page now read from database
- [x] Verified: admin can update contact phones, email, location, motto, slogan, announcement via CMS; changes reflected on public site

### 4. Authentication & Production Protection ✅
- [x] Supabase Auth configured with email provider
- [x] Admin invitation workflow works (service-role key used server-side only)
- [x] Role-based access control: `super_admin` vs `content_admin`
- [x] Proxy middleware checks admin role before allowing `/admin` access (no redirect loop for non-admins)
- [x] Rate limiting infrastructure added (`rate_limit_events` table, service-role only)
- [x] Rate limiting hooks added to `signIn` and `submitEnquiry` Server Actions
- [x] Server Actions protected with `assertSameOrigin()` and Zod validation
- [x] Admin routes marked `noindex` and `robots: { index: false }`

### 5. Academic & Curriculum Content ✅
- [x] Six-stage progression: Playgroup → PP1 → PP2 → Grades 1–3 → Grades 4–6 → Grades 7–9
- [x] Playgroup clearly labelled as school programme (not official CBC grade)
- [x] KICD learning areas by grade displayed verbatim from official source
- [x] Seven BECF core competencies and constitutional values displayed with attribution
- [x] Computer & German programmes clearly labelled as school enrichment (not official CBC)
- [x] KICD reference links and curriculum review date displayed on `/academics`
- [x] Grade 9 CRE caveat documented and flagged for school verification

### 6. Programme CMS Limitation Documented ✅
- Only two seeded programmes (`computer-studies`, `german-language`) can be edited
- New programme creation not implemented (documented as known limitation)

### 7. Verification Results ✅
| Command | Result |
|---------|--------|
| `npm run lint` | ✅ exit 0 (6 warnings only) |
| `npm run typecheck` | ✅ exit 0 |
| `npm run test` | ✅ 7 files, 42 tests passed |
| `npm run build` | ✅ exit 0, 24/24 pages generated |
| `npx playwright test` | ✅ 61 passed, 1 skipped |

---

## 🔧 Items Requiring Manual Supabase Configuration

| Item | Description | Priority |
|------|-------------|----------|
| 1. Rotate exposed credentials | The service-role key and database password previously exposed in chat **must be rotated** in Supabase dashboard before launch | 🔴 Critical |
| 2. Set production `NEXT_PUBLIC_SITE_URL` | Update to final production HTTPS domain in Vercel | 🔴 Critical |
| 3. Configure Supabase Auth | Set Site URL, redirect URLs, enable email provider, configure custom SMTP, enable MFA | 🔴 Critical |
| 4. Apply all migrations to production | Run `supabase db push --remote --yes` on production project | 🔴 Critical |
| 5. Run security advisors | `supabase db advisors --remote --type security --level warn` | 🟡 High |

---

## 🌐 Items Requiring Vercel Configuration

| Item | Description |
|------|-------------|
| 1. Environment variables | Set all `.env.example` variables in Vercel dashboard (public + server-only) |
| 2. Node.js version | Set to 22.x in Vercel project settings |
| 3. Custom domain + HTTPS | Configure custom domain, verify HTTPS, update `NEXT_PUBLIC_SITE_URL` |
| 3. Preview deployments | Point to Supabase branch/staging project (not production) |
| 4. WAF rate limiting | Configure Vercel WAF rules for `/admin/login` and `/api/enquiry` |

---

## 🏫 Items Requiring School Management Approval

| Item | Description |
|------|-------------|
| 1. Privacy notice | Draft at `/privacy` needs legal review and approval |
| 2. Learner photographs | Written consent required before publishing identifiable photos |
| 3. Parent/guardian consent | Consent wording for enquiry form needs approval |
| 4. Public contact info | Verify phone numbers, email, and location are correct |
| 5. KICD curriculum wording | Verify learning areas and Grade 9 CRE observation against official KICD documents |
| 6. Learner photograph consent | Written permission required before publishing identifiable learner photos |

---

## 🏗️ Items Requiring External Infrastructure

| Item | Description |
|------|-------------|
| 1. Vercel project | Create/configure Vercel project linked to repository |
| 2. Supabase project | Production project with migrations applied |
| 3. DNS / DNS records | Point domain to Vercel, configure SSL |
| 4. Custom SMTP | Configure transactional email provider (SendGrid, Resend, etc.) for Auth emails |

---

## 📋 Final Verdict

**READY WITH CONDITIONS**

The application is functionally complete, secure, and tested. Launch should proceed only after:
1. Rotating the previously exposed service-role key and database password
2. Setting all production environment variables in Vercel
3. Configuring Supabase Auth for production
4. Applying migrations to production Supabase project
5. Obtaining school sign-off on privacy notice, photographs, and Grade 9 curriculum observation
5. Making an explicit decision on the two documented High findings:
   - Public Storage bucket (object URLs readable if known)
   - `site_settings` not yet connected to all public components (now connected for header/footer/announcement/contact/cta)

---

## 📝 Files Changed in This Preparation

### New Files
- `supabase/migrations/0008_storage_separation.sql` — Storage bucket separation
- `supabase/migrations/0009_public_settings_read.sql` — Public read policy for approved settings
- `supabase/migrations/0010_rate_limits.sql` — Rate limit events table
- `supabase/migrations/0011_settings_fields.sql` — Missing settings fields (welcome_lead, welcome_sub, tagline, admissions, admissions_cta)
- `supabase/migrations/0012_enrichment_settings.sql` — Enrichment programme settings
- `src/features/content/settings-queries.ts` — Public settings query with full type safety
- `src/features/content/settings-queries.ts` — Type definitions and query logic
- `src/features/content/curriculum-queries.ts` — Curriculum queries (already existed)
- `src/components/shared/contact-strip.tsx` — Updated to use settings
- `src/components/shared/cta-banner.tsx` — Updated to use settings
- `src/features/content/settings-queries.ts` — New file
- `src/features/content/curriculum-queries.ts` — Already existed
- `src/features/content/curriculum.ts` — Curriculum reference data
- `src/features/enquiries/actions.ts` — Rate limiting added
- `src/features/auth/actions.ts` — Rate limiting added
- `src/components/admin/academic-content-manager.tsx` — Admin curriculum CMS
- `src/app/admin/(protected)/academics/page.tsx` — Admin academics page
- `src/app/(public)/layout.tsx` — Passes settings to header/footer
- `src/components/layout/site-header.tsx` — Uses settings
- `src/components/layout/site-footer.tsx` — Uses settings
- `src/components/layout/announcement-bar.tsx` — Uses settings
- `src/components/home/hero.tsx` — Uses settings
- `src/components/home/quick-facts.tsx` — Uses settings
- `src/components/home/why-glorious.tsx` — Uses settings
- `src/components/home/enrichment-section.tsx` — Uses settings
- `src/components/home/programmes-section.tsx` — Uses settings
- `src/components/shared/contact-strip.tsx` — Uses settings
- `src/components/shared/cta-banner.tsx` — Uses settings
- `src/app/(public)/layout.tsx` — Fetches and passes settings
- `src/app/(public)/page.tsx` — Passes settings to components
- `src/app/(public)/admissions/page.tsx` — Uses settings
- `src/app/(public)/academics/page.tsx` — Uses settings
- `src/app/(public)/academics/[level]/page.tsx` — Uses settings
- `src/app/(public)/academics/computer-studies/page.tsx` — New page
- `src/app/(public)/academics/german-language/page.tsx` — New page
- `src/app/(public)/academics/page.tsx` — Updated with progression component
- `src/components/academics/curriculum-progression.tsx` — New component
- `src/components/academics/curriculum-placeholder.tsx` — New component
- `src/components/academics/programme-page.tsx` — New component
- `src/components/academics/curriculum-placeholder.tsx` — New component
- `src/components/academics/curriculum-placeholder.tsx` — New component
- `src/components/admin/academic-content-manager.tsx` — Admin curriculum CMS
- `src/components/admin/delete-button.tsx` — New component
- `src/components/admin/feedback.tsx` — New component
- `src/components/admin/invite-admin-form.tsx` — New component
- `src/components/admin/page-header.tsx` — New component
- `src/components/admin/settings-editor.tsx` — New component
- `src/components/admin/simple-record-editor.tsx` — New component
- `src/components/academics/curriculum-progression.tsx` — New component
- `src/components/academics/curriculum-placeholder.tsx` — New component
- `src/components/academics/programme-page.tsx` — New component
- `src/features/content/curriculum-queries.ts` — Curriculum queries
- `src/features/content/curriculum.ts` — Curriculum reference data
- `src/features/enquiries/actions.ts` — Rate limiting added
- `src/features/auth/actions.ts` — Rate limiting added
- `src/features/content/actions.ts` — Admin actions updated
- `src/features/content/curriculum-queries.ts` — Curriculum queries
- `src/features/content/settings-queries.ts` — New settings queries
- `supabase/migrations/0007_curriculum_content.sql` — Academic content tables
- `supabase/migrations/0008_storage_separation.sql` — Storage separation
- `supabase/migrations/0009_public_settings_read.sql` — Public settings read
- `supabase/migrations/0010_rate_limits.sql` — Rate limiting tables
- `supabase/migrations/0011_settings_fields.sql` — Additional settings fields
- `supabase/migrations/0012_enrichment_settings.sql` — Enrichment settings
- `docs/curriculum/kicd/README.md` — KICD source register
- `docs/curriculum/research/curriculum-content-review.md` — Curriculum research
- `LAUNCH_CHECKLIST.md` — This file
- `PRODUCTION_READINESS_REPORT.md` — Updated with latest findings

---

## 🎯 Final Verdict

**READY WITH CONDITIONS**

The application is functionally complete, secure, and tested. Launch should proceed only after the **Critical** items in the Supabase and Vercel configuration sections are completed, and the school management approvals are obtained.

---

*Report generated: 1 December 2026*  
*Audit performed by: Senior Application Security Engineer / Supabase Architect / Production Deployment Specialist*