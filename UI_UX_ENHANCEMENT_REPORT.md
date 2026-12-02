# UI/UX Enhancement Report

**Date:** 2 December 2026
**Scope:** visual, typography, motion and loading-state enhancement only.
**Preservation:** no routes, school information, database schema, migrations, Supabase policies, authentication, authorization, Server Actions, APIs or CMS permissions were changed.

---

## 1. Components enhanced

### Design system / shared
- `src/app/globals.css` — brand tokens, typography, glassmorphism, motion, skeleton, button, card, header, navigation, footer and reduced-motion utilities.
- `src/app/layout.tsx` — self-hosted `next/font/google` fonts (Playfair Display + Inter) and branded boot loader.
- `src/components/ui/button.tsx` — global button lift/press feedback.
- `src/components/shared/reveal.tsx` (new) — reusable Intersection Observer scroll reveal.
- `src/components/shared/skeleton.tsx` (new) — reusable skeleton primitives.
- `src/components/shared/boot-loader.tsx` (new) — initial branded loading overlay.
- `src/components/shared/empty-state.tsx` — refined empty state.
- `src/components/shared/image-placeholder.tsx` — richer placeholder surface while keeping the explicit “School photograph to be added” label.

### Public website
- `src/components/layout/site-header.tsx` — scroll-aware sticky header, glass effect, animated gold nav underline, refined mobile menu, pulsing admissions CTA.
- `src/components/home/hero.tsx` — staggered hero reveals, floating brand circles, glass badges, stronger hierarchy, image-hover zoom.
- `src/components/home/learning-journey.tsx` — staggered scroll reveals for progression cards.
- `src/components/home/why-glorious.tsx`, `src/components/home/programmes-section.tsx` — animated card icons.
- `src/components/academics/curriculum-progression.tsx` — staggered reveal for academic stage cards.
- `src/app/(public)/layout.tsx` — gentle 250ms page fade.
- `src/app/(public)/news/loading.tsx`, `gallery/loading.tsx`, `academics/loading.tsx` (new) — skeleton states.

### Admin CMS
- `src/components/admin/admin-shell.tsx` — gradient sidebar, glass sticky header.
- `src/components/admin/admin-nav.tsx` — refined active indicator and transitions.
- `src/app/admin/(protected)/page.tsx` — accent stat tiles, icon treatments, quick-action links to existing CMS pages.
- `src/components/admin/feedback.tsx` — toast-style entrance animation.
- `src/components/admin/gallery-manager.tsx`, `src/components/admin/academic-content-manager.tsx` — upload progress indicators.
- `src/app/admin/(protected)/loading.tsx` (new) — dashboard/table skeletons.

---

## 2. Visual improvements

- Brand tokens aligned to the supplied palette: deep navy `#153657`, school green `#16864D`, gold `#D9AF35`, soft white `#F5F7FA`.
- Elegant serif headings via Playfair Display; Inter for body copy; both self-hosted by `next/font` with `display: swap`.
- More generous section rhythm and stronger heading hierarchy.
- Consistent `.surface-card` treatment with restrained hover lift and softer shadows.
- Glassmorphism applied only to the sticky header, hero badges, hero motto, mobile menu and admin header — not to every content card or form.
- Footer link motion, clearer icon alignment and preserved contact details.
- Image placeholders keep their honest labelling while gaining a subtle gradient surface.

---

## 3. Animation system

All animation is CSS-based except the small Intersection Observer helper; no Framer Motion was added.

| Animation | Location | Timing |
|---|---|---|
| Page fade-in | Public layout `<main>` | 250ms ease-out |
| Hero stagger | Hero badges, heading, CTAs, motto, image | 60/120/180/200/240ms delays; 520ms reveal |
| Scroll reveal | Curriculum cards, academic progression cards | 400–600ms ease-out, staggered |
| Header shadow | Site header | 300ms transition at 120px scroll |
| Nav underline | Desktop navigation links | 220ms ease-out |
| Button lift/press | All `Button` instances | 200ms hover, press reset |
| Arrow nudge | Arrow-bearing links/buttons | 200ms ease-out |
| Card hover lift | `.surface-card` | 220ms |
| Card icon hover | Marked icon wrappers | 220ms |
| Floating circles | Hero decorative background | 9s / 12s loops |
| CTA pulse | Header admissions CTA | 3.6s shadow pulse, paused on hover/focus |
| Toast entrance | Admin feedback, empty states | 240ms |
| Skeleton shimmer | Loading skeletons | 1.4s loop |

`prefers-reduced-motion` disables transforms, loops and reveals; revealed content remains fully visible.

---

## 4. Loading states

- **Initial load:** branded navy overlay with the real school logo, gold progress bar and fade-out on page readiness — no artificial delay.
- **Dynamic public content:** skeleton cards/images for news, gallery and academics routes.
- **Admin CMS:** stat and table skeletons, pending/disabled buttons, upload progress bars and animated success/error messages.
- No fabricated data or statistics are shown while loading.

---

## 5. Responsive improvements

- Header shadow/glass effects degrade cleanly on small screens.
- Floating hero circles are decorative, non-interactive and kept behind content; mobile behaviour remains readable.
- Hover-dependent lifts are wrapped in `@media (hover: hover)` so touch devices do not get stuck hover states.
- Existing mobile navigation, grids and card layouts were preserved and only visually refined.

---

## 6. Performance considerations

- `next/font/google` self-hosts fonts, removes external font requests and uses `display: swap`.
- No new animation library was introduced; motion uses CSS transitions/keyframes and a lightweight observer.
- Animations use `transform`/`opacity` and avoid layout-shifting properties.
- Boot loader is `pointer-events: none` and hides on the `load` event or first frame.
- No new images or external assets were added.

---

## 7. Accessibility considerations

- Existing skip link, semantic landmarks, ARIA labels and keyboard interactions were preserved.
- Visible focus rings were restored for inputs, textareas and selects where utilities had cleared the default outline.
- Animations respect `prefers-reduced-motion`; reveals never leave content hidden for those users.
- Decorative circles are `aria-hidden` and non-interactive.
- All original DOM text, button labels and navigation ARIA names were preserved for tests and screen readers.

---

## 8. Tests and results

Freshly run after the enhancement:

| Command | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run test` | 11 files, **61 passed** |
| `npm run build` | exit 0 |
| `npx playwright test` | **61 passed**, 1 intentional skip |

Additional checks:
- Browser console errors on `/`, `/academics`, `/gallery`, `/news`, `/contact`, `/admin/login`: **none**.
- Reduced-motion emulation: no hidden reveal elements.
- Public routes, mobile navigation, academic pages, gallery, news, contact/enquiry form, admin login redirect and CMS pages all covered by the Playwright and unit suites.

---

## 9. Hero heading visibility fix (2 December 2026)

**Diagnosis:** the hero heading was not partially transparent. Computed styles showed `opacity: 1`, the `Reveal` wrapper had reached `is-visible`, decorative circles were behind the content, and the gold tagline was correct. The actual cause was CSS source order: the global `.heading-display` rule (`color: var(--color-brand-deep)`, `#153657`) is defined after Tailwind utilities, so it overrode the heading's `text-white` class. The result was dark navy text on a dark navy hero background.

**Fix (scoped to the hero only):**
- Added `.hero-heading { color: #ffffff; opacity: 1; font-weight: 700; }` after `.heading-display` in `globals.css`.
- Added `.hero-supporting { color: #f1f5f9; opacity: 1; }` after `.heading-display` in `globals.css`.
- Applied those two classes to the existing hero `<h1>` and supporting `<p>`; no wording, layout, animation or other component was changed.

**Verification:** computed styles at 1440px, 834px and 390px:
- Heading: `rgb(255,255,255)`, opacity `1`, weight `700`.
- Supporting paragraph: `rgb(241,245,249)`, opacity `1`.
- Gold tagline: unchanged `rgb(217,175,53)`, opacity `1`.
- Reveal wrapper reached `is-visible` in all viewports; reduced-motion mode kept heading and wrapper opacity at `1`.
- Browser console: no errors in any viewport.

`npm run lint`, `npm run typecheck` and `npm run build` all pass after the fix.

---

## 10. Intentionally unchanged elements

- All school content, slogans, contacts, curriculum wording and image-placeholder honesty.
- All routes, metadata, sitemap and robots configuration.
- Supabase schema, migrations, RLS, storage policies, service-role handling and environment variables.
- Authentication, authorization, admin roles and Server Action business logic.
- Existing forms, validation rules, enquiry workflow and admin CRUD behaviour.
- The official logo artwork and favicon assets.
- No new modules, dependencies or database changes.
