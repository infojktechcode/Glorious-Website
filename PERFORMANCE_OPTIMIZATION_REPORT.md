# Performance Optimization Report

**Date:** 2 December 2026
**Scope:** nextjs performance optimization without redesign or business-logic changes.
**Production URL:** https://glorious-website-ashen.vercel.app

---

## 1. Original measurements (supplied from production)

| Metric | Reported value |
|---|---|
| LCP | 3,975 ms |
| TTFB | 1,859 ms |
| Element render delay | 2,115 ms |
| LCP element | `h1.hero-heading` |
| Main-thread extension interference | ~616 ms |
| Legacy JavaScript | 14.6 kB |
| Image preload warning | `/_next/image?url=%2Fimages%2Fbranding%2Fschool-logo.jpg&w=48&q=75` unused |

No Lighthouse run was performed during this task. The before/after numbers below are **local production-mode measurements** (`next start`) under the same conditions, with a clean Chromium browser and no extensions. They are not deployed Lighthouse scores.

---

## 2. Root causes identified

1. **Hero visibility gated by JavaScript** — the H1, supporting paragraph and CTAs were wrapped in `Reveal`, whose `.reveal` rule starts at `opacity: 0` and only becomes visible after an Intersection Observer callback. Even though it eventually reached opacity 1, the LCP element could not paint until client JS and the observer ran.
2. **Dynamic homepage rendering and duplicate Supabase calls** — both the public layout and the homepage awaited `getPublicSettings()`, which used the cookie-based `createClient()`. `cookies()` forces dynamic rendering, and the same settings query could run twice per request. Response headers showed `Cache-Control: private, no-cache, no-store` and a cold TTFB of ~1.7 s locally.
3. **Unnecessary logo preload** — `priority` on the header logo (`width={46}` → optimized `w=48`) and on the boot-loader logo generated preloads, while the LCP element is text.
4. **No browserslist configuration** — Next could target older browsers, producing legacy transforms/polyfills.
5. **Extension interference (~616 ms)** — browser-extension main-thread work is outside application code; clean-browser testing was used for measurements.
6. **Third-party scripts** — no analytics or Vercel script tags were found; only Sentry via `instrumentation-client.ts` with a DSN. It was retained because it provides useful production monitoring.

---

## 3. Files modified

- `src/components/home/hero.tsx` — removed Reveal wrappers; CSS-only entrance with visible initial state.
- `src/app/globals.css` — added `@keyframes hero-enter-in` and `.hero-enter` with opacity fixed at 1.
- `src/features/content/settings-queries.ts` — anon, cookie-free public client + `unstable_cache` (tag `site-settings`, 300 s) + React `cache()` deduplication.
- `src/features/content/actions.ts` — `updateTag("site-settings")` on settings save.
- `src/components/layout/site-header.tsx`, `src/components/shared/boot-loader.tsx` — removed unnecessary `priority` from logos.
- `package.json` — added a modern `browserslist` target.

No database schema, RLS policy, auth, CMS permission or school content was changed.

---

## 4. Changes implemented

- **Hero**: H1, supporting paragraph, badges and CTAs are now in the initial HTML with `opacity: 1`. The subtle entrance is CSS-only (`hero-enter-in` 520 ms, staggered 40–160 ms) and starts from opacity 1, so it never delays painting. Floating circles remain independent decorative elements. `prefers-reduced-motion` disables the animation.
- **TTFB**: public settings now use the anon `createPublicClient()` with a tagged 300 s cache; layout and page calls are deduplicated with React `cache()`. The homepage is now statically generated with ISR (`5m`, `stale-while-revalidate`) instead of dynamically rendered per request. CMS saves call `updateTag("site-settings")` and `revalidatePath()` to invalidate.
- **Logo preload**: removed `priority` from the header and boot-loader images. The logo remains in all locations and still uses `next/image`.
- **JavaScript**: added `browserslist: [">0.2%", "not dead", "not op_mini all", "supports es6-module"]` to avoid unnecessary legacy transforms. No dependency was added.
- **Third-party scripts**: none removed; no analytics/Vercel script tags were present.

---

## 5. TTFB before and after

### Local production-mode (`next start`, clean curl)

| Stage | Cold | Warm |
|---|---|---|
| Before | 1.72 s | 0.31–0.49 s |
| After | 0.044 s | 0.006–0.024 s |

After headers: `x-nextjs-cache: HIT`, `Cache-Control: s-maxage=300, stale-while-revalidate=...`.

### Production (supplied, not re-measured)
Original TTFB: 1,859 ms. No post-deploy Lighthouse/TTFB measurement was available, so no production improvement is claimed.

---

## 6. LCP before and after

### Local clean Chromium

| Viewport | Before LCP | After LCP |
|---|---|---|
| Desktop 1440×900 | 1,948 ms | 360 ms |
| Mobile 390×844 | 1,408 ms | 156 ms |

Original production LCP: 3,975 ms. This was not re-measured against the deployed site; the local numbers show the direction and magnitude but are not production Lighthouse results.

---

## 7. FCP, CLS and INP

| Metric | Before (local) | After (local) |
|---|---|---|
| FCP desktop | 916 ms | 360 ms |
| FCP mobile | 548 ms | 156 ms |
| CLS | Not measured | Not measured |
| INP | Not measured | Not measured |

No CLS or INP tooling was run, so no values are claimed.

---

## 8. Logo preload warning resolution

All nine logo usages were inspected. `priority` existed on the header image (optimized `w=48`) and the boot-loader image. Both were removed because the LCP element is the H1 text. `next/image` optimization remains enabled. After the change, the rendered document contains no `link[rel="preload"][as="image"]` entries, so the unused preload warning is resolved.

---

## 9. JavaScript optimization findings

- No `next/script`, analytics or Vercel Speed Insights tags were found in the source.
- Sentry remains configured via `instrumentation-client.ts` with a DSN; it was intentionally kept for error monitoring.
- A modern browserslist was added; no dependency was added or removed.
- The 14.6 kB legacy JavaScript figure is from the original production report; a new Lighthouse run was not available, so the post-change legacy-JavaScript value is **not measured**.

---

## 10. CMS revalidation verification

A live super-admin test changed `school_motto`, waited, and checked the public footer:
- First request after save served the previously cached page; the following request showed the updated motto (ISR stale-while-revalidate behaviour).
- The temporary test value was restored to the approved motto afterwards; the database value was verified.

`updateTag("site-settings")` plus `revalidatePath()` ensures public pages invalidate. No private admin data is cached in the public settings path.

---

## 11. Automated test results

| Command | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run test` | 11 files, **61 passed** |
| `npm run build` | exit 0; `/` generated as static with `5m` revalidate |
| `npx playwright test` | **61 passed**, 1 intentional skip |

Additional clean-browser checks: hero H1 opacity 1 and visible in normal and reduced-motion modes; no console errors; no image preload links; CMS settings change propagated to public rendering.

---

## 12. Remaining bottlenecks and recommendations

**Remaining**
- Sentry client instrumentation still ships JavaScript; useful but not free.
- The boot loader is still a fixed overlay until `window.load`; it no longer preloads an image but remains a visual layer.
- Google Maps iframes on contact pages are external and lazy-loaded; they are not on the homepage.
- Browser-extension main-thread interference (~616 ms measured originally) is outside application control.
- CLS/INP and post-deploy Lighthouse were not measured.

**Vercel**
- Run Lighthouse against `https://glorious-website-ashen.vercel.app` before and after this deploy using the same throttling/conditions.
- Confirm the deployment region is close to the Supabase project region to minimise TTFB for dynamic admin routes.
- Keep `NEXT_PUBLIC_SITE_URL` set to the production HTTPS domain.
- Consider Vercel Speed Insights only if the data will be acted on; it adds a script.

**Supabase**
- Keep RLS on `site_settings` and the public read policy limited to approved keys (already in migration `0009`).
- Keep migrations `0001`–`0012` applied to the production project.
- Monitor Auth and REST latency separately from Vercel function latency when investigating future TTFB changes.
