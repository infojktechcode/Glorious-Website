# Production Readiness Review

Scope: the working tree at the time of this review. **No live Supabase project
was contacted and no live integration test was run.** "Verified" below means
checked locally (lint, typecheck, unit/integration tests, production build and
Playwright against the built app). Items marked "needs live verification" must
be checked after migrations and environment variables are in place.

## Summary

| Area | Status | Blocking for launch? |
|---|---|---|
| SEO metadata / sitemap / robots | Good, one config risk | Set `NEXT_PUBLIC_SITE_URL` |
| Mobile responsiveness | Verified at 375 px and Pixel 7 | Physical-device check recommended |
| Accessibility | Good basics; no axe audit | Recommended before launch |
| Security headers | Partial | CSP needs staged rollout |
| Error handling | Basic coverage | Add `global-error.tsx` |
| Image optimisation | Mostly good | Build-time Supabase URL required |
| Supabase readiness | **Migration gap fixed** | Apply `0005` before launch |
| CMS → public content wiring | Known functional gap | Product decision required |
| Vercel configuration | Not present in repo | Configure in dashboard |

---

## 1. SEO metadata

**Verified**
- Root metadata in `src/app/layout.tsx`: `metadataBase`, title template,
  description, Open Graph, `lang="en-KE"`, favicons, `robots: index/follow`.
- `createMetadata()` in `src/lib/seo/metadata.ts` gives each public route a
  unique title, description, canonical URL, Open Graph and Twitter metadata.
  12 routes use it; the homepage relies on root metadata.
- Admin layout sets `robots: { index: false, follow: false }`.

**Risks / actions**
- `NEXT_PUBLIC_SITE_URL` falls back to `http://localhost:3000`
  (`src/lib/seo/metadata.ts:5`). If unset in production, canonical URLs, OG
  URLs, sitemap entries and admin invitation redirects point at localhost.
  **Set this variable in Vercel before deploying.**
- No `openGraph.images` / Twitter image is configured; social shares will not
  have a branded preview image. Optional enhancement.
- No structured data is present. This is intentional: the spec forbids fake
  ratings, reviews or testimonials.

## 2. Sitemap and robots

**Verified**
- `src/app/sitemap.ts`: 16 static public paths plus published news slugs from
  Supabase; `revalidate = 3600`.
- `src/app/robots.ts`: allows `/`, disallows `/admin` and `/api/`, advertises
  sitemap and host.
- Admin routes are noindex and blocked by robots.

**Risks / actions**
- Static `lastModified = new Date()` changes on every regeneration; harmless,
  but not a true content modification date.
- News slugs depend on Supabase being reachable during regeneration; when it is
  unavailable the function returns an empty list rather than throwing, which is
  safe but can temporarily omit posts from the sitemap. Needs live verification.

## 3. Mobile responsiveness

**Verified**
- Playwright mobile project (Pixel 7) plus a 375 px test: all 17 public routes
  render with one main landmark, the mobile menu opens/navigates/closes, form
  errors are visible, and the skip link is focusable.
- Layouts use CSS grid/flex breakpoints, fluid type and `container-site`.

**Risks / actions**
- No physical iOS/Android device or tablet (e.g. 768 px iPad) testing was
  performed. Recommended before launch.
- Touch target sizing was not formally audited against WCAG 2.5.8 (24×24 px);
  most interactive elements exceed it, but the checkbox and small footer links
  should be measured on device.

## 4. Accessibility

**Verified**
- Skip link, semantic landmarks (`header`, `main`, `nav`, `footer`), logical
  headings, breadcrumbs, labelled form fields, `role="alert"` errors,
  `aria-current`, `aria-expanded` on the mobile menu, visible `:focus-visible`
  outline, and `prefers-reduced-motion` handling.
- Placeholders use real text, not images; decorative icons are `aria-hidden`.

**Risks / actions**
- No automated axe/Lighthouse accessibility audit was run. Recommended.
- Colour contrast of small gold-on-light text (e.g. the placeholder badge
  `#8a6810` on pale gold) should be measured; current design uses gold only as
  an accent, but the badge is small.
- Async admin status messages use plain text; consider `aria-live="polite"` for
  save results in `feedback.tsx`.

## 5. Security headers

**Verified** (`next.config.ts`)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `poweredByHeader: false`

**Risks / actions**
- **No Content-Security-Policy.** Next.js requires `unsafe-inline` scripts for
  its runtime unless nonces are implemented. Roll out a report-only CSP first,
  then enforce once verified in production.
- HSTS is normally set by Vercel for custom domains; confirm it is present.
- `X-Frame-Options: DENY` prevents embedding the site in an iframe; this is
  intentional.
- Rate limiting for `/admin/login` and enquiry submissions is still a manual
  hosting/WAF task. See `IMPLEMENTATION_PLAN.md`.
- Server Action body limit raised to 6 MB for uploads; keep an eye on abuse —
  MIME/size validation and admin authorization mitigate this.

## 6. Error handling

**Verified**
- `src/app/error.tsx` shows a user-safe message and logs only `error.digest`;
  no enquiry content or personal data is logged.
- `src/app/not-found.tsx` provides a useful 404 with navigation.
- Supabase failures degrade to explicit states: news/gallery empty states,
  "online enquiries temporarily unavailable" and "backend not configured"
  rather than fake data.

**Risks / actions**
- No `global-error.tsx` for errors in the root layout; add one before launch.
- No `loading.tsx` files. Admin pages are dynamic; a lightweight loading
  skeleton would improve perceived performance.
- Sentry is guarded by DSN and has PII collection disabled; source-map upload
  only runs with `SENTRY_AUTH_TOKEN`.

## 7. Image optimisation

**Verified**
- `next/image` is used for the logo and all Supabase-hosted public images,
  with `sizes` on news/gallery grids.
- Below-the-fold images are lazy by default; the header logo uses `priority`.

**Risks / actions**
- `images.remotePatterns` is derived from `NEXT_PUBLIC_SUPABASE_URL` **at build
  time** (`next.config.ts:12-21`). If the variable is absent during the Vercel
  build, remote images will be rejected at runtime. Set it in the build
  environment and redeploy. The `try/catch` silently returns an empty pattern
  list — consider failing the build in production when the value is missing.
- The admin gallery thumbnail uses a raw `<img>` (lint suppression). It is
  authenticated-only, so impact is low.
- No blur placeholders; not required.
- A public Storage bucket means unpublished-but-uploaded images are reachable
  by direct URL. See `SUPABASE_SETUP.md` section 4.

## 8. Performance

**Verified**
- Server Components by default; only interactive UI is client-side.
- Static public pages, ISR (`revalidate = 60`) for news/gallery,
  `revalidate = 3600` for sitemap, dynamic admin pages.
- Indexed columns: enquiry status/created, news status/published, events
  status/date, gallery category/published/sort, facilities published/sort.
- No unnecessary backend services or client-side data fetching.

**Risks / actions**
- `getPublishedPosts()` and `getPublishedGalleryImages()` call `cookies()`
  through the server client inside ISR routes; with Supabase configured this
  may force dynamic rendering. Measure after integration and switch those
  reads to a non-cookie anon client if ISR is lost.
- No Lighthouse/Core Web Vitals run was performed; the site is image-led, so
  measure LCP on a throttled mobile connection before launch.
- Sentry traces are sampled at 10% server / 5% client; acceptable.

## 9. Supabase / backend readiness

See `SUPABASE_SETUP.md`. Key points:
- **Fixed:** added `0005_explicit_grants.sql` for the 2026-10-30 Data API
  exposure change. This migration is mandatory.
- **Fixed:** `.env.example` documents publishable and anon key names, and
  clearly separates server-only secrets.
- **Fixed:** `package.json` requires Node 22+ (Supabase JS dropped Node 20 in
  June 2026).
- **Fixed:** `supabase/config.toml` generated and set to
  `auto_expose_new_tables = false`.
- **Fixed:** settings admin page now requires `super_admin`.
- **Outstanding:** no live RLS/storage/auth test has been run. See
  `LIVE_INTEGRATION_TEST_PLAN.md`.

### Known functional gaps (product decisions, not hidden)

1. Public pages use approved static constants. Edits made in `/admin/settings`,
   `/admin/facilities` and `/admin/academics` update the database but are **not
   reflected on the public site**. Wiring them in requires a DB read with
   static fallback; this was not changed during this preparation pass.
2. `events` are editable in the CMS but there is no public events route or
   component; they are not displayed publicly.
3. `news_posts.cover_image_path` and `events.cover_image_path` exist in the
   schema but no upload UI writes them. Academic stage/programme images *are*
   editable and uploadable in `/admin/academics` (migration `0007`).
4. The privacy notice is explicitly marked "draft for school review".

## 10. Vercel deployment configuration

There is no `vercel.json`; use the Vercel dashboard.

**Required settings**

| Setting | Value |
|---|---|
| Framework preset | Next.js |
| Node.js version | 22.x |
| Build command | `npm run build` (default) |
| Output directory | default / `.next` |
| Environment variables | all from `.env.example`, including `NEXT_PUBLIC_SITE_URL`, Supabase URL + publishable key, `SUPABASE_SERVICE_ROLE_KEY` |
| Custom domain + HTTPS | configure, then set `NEXT_PUBLIC_SITE_URL` to it |
| Preview deployments | use a Supabase branch/staging project; never point previews at production data |
| Deployment protection | enable for previews; `/admin` must remain noindex |

**Post-deploy checks**

1. `curl https://<domain>/api/health` → `status: "ok"`,
   `backend: "supabase-configured"`.
2. Visit `/gallery` and `/news` to confirm remote images load.
3. Run the live integration plan (`LIVE_INTEGRATION_TEST_PLAN.md`) on staging.
4. Confirm `robots.txt`, `sitemap.xml`, canonical tags and OG metadata use the
   production domain.
5. Confirm Sentry receives a test error (if configured).

**Commands to run locally before pushing**

```bash
npm install
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e   # runs build + Playwright
```
