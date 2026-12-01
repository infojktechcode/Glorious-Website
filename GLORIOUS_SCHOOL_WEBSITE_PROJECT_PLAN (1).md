# GLORIOUS GROUP OF SCHOOLS

## Website Strategic Plan, Architecture, Technology Stack & OpenCode Master Prompt

**Location:** Sixers, Kitengela, Kajiado County, Kenya\
**Levels:** Playgroup to Grade 9\
**Product:** Public school website with secure administration dashboard\
**Brand motto:** Education is the key for a better tomorrow.

------------------------------------------------------------------------

# 1. Executive summary

Build a modern, responsive, accessible and SEO-friendly website for
Glorious Group of Schools. The first release is a public-facing school
website with a secure content-management dashboard (CMS). It is **not**
a complete school management system.

The owner specifically requests designed image placeholders for these
five categories: 1. School buildings and compound. 2. Learners in their
school uniforms. 3. Classrooms and computer laboratory. 4. Teachers
interacting with learners. 5. Sports, events and extracurricular
activities.

Use clearly labelled, attractive placeholder panels until authentic
school photographs are supplied. Do not use AI-generated or unrelated
stock photos as if they were real school photographs.

## 1.1 Verified project information supplied by the school

-   **Name:** Glorious Group of Schools
-   **Location:** Sixers, Kitengela, Kajiado County, Kenya
-   **Levels:** Playgroup, PP1, PP2, Grades 1--9
-   **Motto on official logo:** Education is the key for a better
    tomorrow.
-   **Main slogan:** Excellence in Learning. Success for Life.
-   **Supporting tagline:** Nurturing Bright Minds, Building Confident
    Futures.
-   **Other promotional messages:** Give Your Child a Brighter Tomorrow.
    Your Child's Future Starts Here!
-   **Admissions message:** Admissions Ongoing.
-   **Phone / WhatsApp details supplied:** 0708255641 / 0798313906
    (confirm which numbers are WhatsApp-enabled before launch).
-   **Email:** gloriousgroupofschool001@gmail.com
-   **Programmes and enrichment:** Computer lessons and German lessons
    for all learners from Grade 1 to Grade 9; Glorious German Trip; Free
    Fun Day for all learners.
-   **Learner support:** Guiding and counselling services.
-   **Facilities stated in the brochure:** Modern TV Learning Centre,
    CCTV surveillance, nurse station and first aid kit.
-   **Nutrition:** The school offers learners a balanced diet.

Do not invent school history, staff names, fees, hours, postal/street
address, registration number, accreditation, results, testimonials,
awards, social-media URLs, policies or event dates. Omit missing
information or mark it as an editable placeholder.

## 1.2 Brand system

Use the uploaded official shield logo as the authoritative identity.
Preserve the logo artwork: do not redraw, stretch, distort or recolour
it.

Suggested digital colour tokens inspired by the logo:

  Token             Hex         Use
  ----------------- ----------- ------------------------------------------
  School green      `#078C45`   Highlights and growth accents
  Navy blue         `#124B83`   Navigation, headings and primary actions
  Deep navy         `#0B2F55`   Footer and dark surfaces
  White             `#FFFFFF`   Main backgrounds
  Gold accent       `#D9AD37`   Small highlights and calls to action
  Soft background   `#F6F8FA`   Alternating sections
  Body text         `#263445`   Readable body copy

These are suggested web values, not a claim that they are exact sampled
logo values.

**Design direction:** modern, warm, trustworthy and premium; clean
white/soft-neutral surfaces; generous spacing; strong typography; navy
and green as primary colours; restrained gold; subtle motion; responsive
layouts; accessible contrast and visible keyboard focus. Avoid clutter,
excessive gradients, heavy animations and generic template styling.

------------------------------------------------------------------------

# 2. Strategic plan

## 2.1 Vision

Create a trusted digital front door for Glorious Group of Schools that
helps parents understand the school, explore its learning levels,
discover learner support and facilities, and contact admissions easily.

## 2.2 Objectives

1.  Establish a consistent and credible online identity.
2.  Explain the learning journey from Playgroup through Grade 9.
3.  Make admissions enquiries easy on phones and computers.
4.  Present facilities, learner welfare and co-curricular activities.
5.  Let authorised school staff update website content without editing
    code.
6.  Improve discoverability through technical and on-page SEO.
7.  Build a maintainable foundation without overengineering version 1.

## 2.3 Audiences and needs

  -----------------------------------------------------------------------
  Audience                Need                    Website response
  ----------------------- ----------------------- -----------------------
  Prospective parents     Understand the school,  Home, academics,
                          levels and admissions   admissions and contact

  Existing parents        Find updates, menu and  News, events and
                          activities              school-life content

  Learners                Explore school          Gallery and school life
                          activities              

  Teachers/staff          Present learning        Academics and approved
                          activities              staff content

  Leadership              Keep information        Secure admin dashboard
                          accurate                

  Community               Find school details     About and contact pages
  -----------------------------------------------------------------------

## 2.4 Website sitemap

Public routes: - `/` --- Home - `/about` --- About the School -
`/academics` --- Academic Overview - `/academics/playgroup` -
`/academics/pre-primary` - `/academics/lower-primary` -
`/academics/upper-primary` - `/academics/junior-school` -
`/admissions` - `/facilities` - `/school-life` - `/school-meals` -
`/news` - `/news/[slug]` - `/gallery` - `/contact` - `/privacy`

Admin routes: - `/admin/login` - `/admin` - `/admin/enquiries` -
`/admin/news` - `/admin/events` - `/admin/gallery` -
`/admin/facilities` - `/admin/settings`

Do not fill pages with invented claims. Use concise approved content,
editable draft content or a clearly labelled "Information coming soon"
state.

## 2.5 Homepage content order

1.  Admissions announcement strip.
2.  Header: logo, navigation and admissions CTA.
3.  Hero: "Nurturing Bright Minds, Building Confident Futures."
    Supporting copy, "Explore Our School" and "Enquire Today" actions,
    plus campus image placeholder.
4.  Quick facts: location and education levels; no unsupported
    statistics.
5.  Welcome/introduction using supplied wording.
6.  Learning journey from Playgroup through Grade 9.
7.  Why Glorious: learning, character development, creativity and
    personal growth.
8.  Facilities and learner welfare.
9.  Learning enrichment: computer and German lessons for learners in
    Grades 1–9.
10. Programmes: German Trip, Free Fun Day, sports and extracurricular
    activities.
11. Balanced diet section highlighting learner nutrition and wellbeing.
12. Gallery preview with five placeholder categories.
13. Admissions CTA.
14. Contact details.
15. Footer with logo, motto, links and contacts.

## 2.6 Academic structure

Represent the Kenyan education journey accurately: - Early childhood:
Playgroup, PP1 and PP2. - Lower Primary: Grades 1--3. - Upper Primary:
Grades 4--6. - Junior School: Grades 7--9.

Playgroup is an additional early-years programme. The school offers
computer lessons and German lessons to all learners from Grade 1 through
Grade 9. Do not invent detailed subject syllabuses, lesson timetables,
pathways, certifications, assessment results or accreditation.

## 2.7 Image placeholder strategy

Build a reusable `ImagePlaceholder` component with props such as
`category`, `title`, `description`, `aspectRatio`, `variant` and
optional icon.

It must have: - Category-appropriate Lucide icon. - Clear category
label. - Helper text such as "School photograph to be added". - Neutral
background, subtle dashed border and brand accents. - Consistent aspect
ratios and responsive sizing. - Accessible text and compact/large
variants. - No broken image icon and no external placeholder-image
service.

  ------------------------------------------------------------------------
  Category              Where to use                          Aspect ratio
  --------------------- --------------------- ----------------------------
  School buildings and  Home hero, About,                             16:9
  compound              Contact               

  Learners in school    Home, Academics,                               4:3
  uniforms              Gallery               

  Classrooms and        Facilities, Academics                          4:3
  computer laboratory                         

  Teachers interacting  About, Academics                               4:3
  with learners                               

  Sports, events and    School Life, Gallery                          16:9
  extracurricular                             
  activities                                  
  ------------------------------------------------------------------------

The Gallery page must display all five categories before any photos are
uploaded. Later, admins must be able to upload approved photographs into
each category. The public site should switch from placeholder to
approved photo when one is available. Never imply that a placeholder is
an actual school photo.

## 2.8 Admissions conversion strategy

The main conversion is a parent enquiry, not payment.

Journey: parent visits site → reviews learning levels and school
information → opens admissions page → submits enquiry → server validates
and stores it → confirmation appears → admin follows up.

Form fields: - Parent/guardian name (required) - Phone number
(required) - Email (optional) - Intended level (required: Playgroup,
PP1, PP2, Grades 1--9, Not sure) - Preferred contact method (optional) -
Message (optional) - Consent to be contacted (required)

Do not collect the child's full name, date of birth, medical
information, assessment data or other unnecessary child data in this
initial form. Provide click-to-call. Add WhatsApp links only after
confirming the correct WhatsApp number(s).

## 2.9 Admin CMS scope

-   Dashboard overview: new enquiries and recent activity.
-   Edit school profile, public contact details and slogans.
-   News: create, edit, draft, publish, unpublish and delete.
-   Events and announcements management.
-   Gallery: upload, caption, categorise, reorder and remove images.
-   Replace homepage/category placeholders with approved images.
-   Edit academic programme descriptions.
-   Edit facilities and school-life cards.
-   Edit weekly meal menu.
-   Review enquiries and update status: New, Contacted, Follow-up,
    Closed.
-   Admin users managed through a secure owner-controlled process.

Public pages show published content only. Use draft/published states.

## 2.10 Delivery phases

  -----------------------------------------------------------------------
  Phase                   Work                    Deliverable
  ----------------------- ----------------------- -----------------------
  0\. Discovery           Verify logo, contacts,  Approved content
                          content, privacy        checklist
                          requirements and domain 

  1\. Foundation          App setup, design       Running foundation
                          tokens, routing and     
                          shared components       

  2\. Public website      Pages, navigation,      Public website
                          responsive layouts and  
                          placeholders            

  3\. Backend             Supabase schema, RLS,   Secure data layer
                          storage and validation  

  4\. Admin CMS           Authentication,         Working CMS
                          dashboard, content      
                          CRUD, gallery and       
                          enquiries               

  5\. Quality             Accessibility,          Release candidate
                          responsive, SEO,        
                          security and tests      

  6\. Launch              Domain, environment     Live website
                          variables, deployment   
                          and handover            
  -----------------------------------------------------------------------

## 2.11 Acceptance criteria

-   All public routes work on mobile, tablet and desktop.
-   Five image placeholder categories are present and clearly labelled.
-   School logo and colours are consistently applied.
-   Enquiry form validates and stores submissions securely.
-   Admin routes reject unauthenticated and unauthorized users.
-   Public visitors can only read published content.
-   Admins can update content without code changes.
-   No secrets are committed.
-   Images have appropriate alt text when uploaded.
-   SEO metadata, sitemap and robots configuration exist.
-   Keyboard navigation and focus states work.
-   Computer and German lessons are clearly presented for Grades 1–9.
-   The balanced-diet statement is included without publishing an
    unapproved menu.
-   No fabricated school details or photos appear.

------------------------------------------------------------------------

# 3. Software architecture plan

## 3.1 Architecture decision

Use a **Next.js full-stack application** for the public website and CMS,
with Supabase as the managed backend. A separate Express API is not
required for this content-led first release.

Use Next.js Server Components, Server Actions and Route Handlers where
appropriate. Keep privileged database and storage operations
server-side.

Do not introduce Prisma, Express, Redis, queues, microservices or local
database installations unless a documented future requirement justifies
them.

## 3.2 High-level architecture

``` mermaid
flowchart TD
    V[Parents and Visitors] --> WEB[Next.js Public Website]
    ADMIN[School Administrators] --> AUTH[Supabase Auth]
    ADMIN --> DASH[Protected Admin Dashboard]
    WEB --> SERVER[Next.js Server Components]
    DASH --> MUT[Server Actions / Route Handlers]
    SERVER --> DB[(Supabase PostgreSQL)]
    MUT --> DB
    MUT --> STORAGE[Supabase Storage]
    AUTH --> DASH
    DB --> RLS[Row Level Security]
    RLS --> SERVER
    RLS --> MUT
    WEB --> SEO[Metadata / Sitemap / SEO]
    WEB --> SENTRY[Sentry Monitoring]
```

## 3.3 Application layers

**Presentation** - Next.js App Router and React Server Components by
default. - Client Components only for interactive UI. - Tailwind CSS 4,
shadcn/ui and Lucide. - Shared header, footer, navigation, cards, forms
and image placeholders.

**Application** - Server Actions for trusted form submissions and admin
mutations. - Route Handlers for endpoints that need HTTP interfaces. -
Zod validation for all external input. - Authorization checks on every
protected mutation. - Consistent loading, error, empty and success
states.

**Data** - Supabase PostgreSQL. - Supabase Auth for administrators. -
Supabase Storage for approved school images. - SQL migrations committed
to Git. - Generated Supabase TypeScript types. - RLS on every exposed
table.

**Observability** - Sentry for production errors. - Structured server
logs without personal data. - Do not log full enquiry messages, phone
numbers or sensitive information.

## 3.4 Suggested repository structure

``` text
glorious-group-of-schools/
├── public/
│   ├── images/branding/school-logo.png
│   ├── images/placeholders/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── academics/
│   │   │   ├── admissions/page.tsx
│   │   │   ├── facilities/page.tsx
│   │   │   ├── school-life/page.tsx
│   │   │   ├── school-meals/page.tsx
│   │   │   ├── news/
│   │   │   ├── gallery/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   └── privacy/page.tsx
│   │   ├── admin/
│   │   │   ├── login/page.tsx
│   │   │   └── (protected)/
│   │   ├── api/
│   │   ├── layout.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── academics/
│   │   ├── admissions/
│   │   └── shared/
│   ├── features/
│   │   ├── enquiries/
│   │   ├── content/
│   │   ├── gallery/
│   │   └── news/
│   ├── lib/
│   │   ├── supabase/
│   │   ├── validations/
│   │   ├── auth/
│   │   └── seo/
│   └── types/
├── supabase/
│   ├── migrations/
│   └── seed.sql
├── tests/
│   ├── e2e/
│   └── integration/
├── .env.example
├── README.md
├── package.json
└── next.config.ts
```

Adapt to an existing repository rather than blindly replacing a working
structure.

## 3.5 Database design

Create SQL migrations for these core tables, using UUID primary keys,
timestamps, constraints, indexes and foreign keys where appropriate.

### `admin_profiles`

-   `id` UUID referencing `auth.users(id)`
-   `display_name`
-   `role`: `super_admin` or `content_admin`
-   `created_at`, `updated_at`

No public admin self-registration. Provision the first admin securely
through Supabase dashboard/CLI or a documented server-side bootstrap
procedure. Never hardcode credentials.

### `site_settings`

-   `id`
-   `key` (unique)
-   `value` JSONB
-   `updated_at`
-   `updated_by`

### `admissions_enquiries`

-   `id`
-   `parent_name`
-   `phone`
-   `email` nullable
-   `intended_level`
-   `preferred_contact_method` nullable
-   `message` nullable
-   `consent_to_contact`
-   `status`: `new`, `contacted`, `follow_up`, `closed`
-   `created_at`, `updated_at`

Public users cannot read enquiries. Use a validated server-side
submission operation or a narrowly scoped insert policy.

### `news_posts`

-   `id`, `title`, `slug` unique, `excerpt`, `body`
-   `cover_image_path` nullable
-   `status`: `draft`, `published`
-   `published_at` nullable
-   `created_by`, `created_at`, `updated_at`

Public read only published posts. Sanitize rich text or use a safe
content format.

### `events`

-   `id`, `title`, `slug`, `description`
-   `event_date` nullable
-   `cover_image_path` nullable
-   `status`, `created_at`, `updated_at`

Do not invent dates. Public visitors see published events only.

### `gallery_categories`

-   `id`, `name`, `slug` unique, `description`
-   `sort_order`, `is_active`

Seed: 1. School Buildings & Compound 2. Learners in School Uniforms 3.
Classrooms & Computer Laboratory 4. Teachers & Learner Interaction 5.
Sports, Events & Extracurricular Activities

### `gallery_images`

-   `id`, `category_id`, `storage_path`
-   `alt_text`, `caption` nullable
-   `sort_order`, `is_published`
-   `created_at`, `created_by`

### `academic_levels`

Seed Playgroup, PP1, PP2, Lower Primary (Grades 1--3), Upper Primary
(Grades 4--6), Junior School (Grades 7--9). Descriptions should be
editable and only contain approved information.

### `facilities`

-   `id`, `title`, `description`, `icon_key`
-   `image_path` nullable, `sort_order`, `is_published`

Seed only supplied items: Modern TV Learning Centre, CCTV surveillance,
Nurse Station and First Aid, Guidance and Counselling. School management
must approve public wording.

## 3.6 Security and authorization

-   Enable RLS on every table exposed through Supabase APIs.
-   Public users read only published public content.
-   Public users cannot read admin profiles, enquiries, drafts or
    private settings.
-   Only authorized admins can read/update enquiries and manage content.
-   Check roles server-side on every admin mutation; hiding a UI button
    is not authorization.
-   Use the current recommended Supabase Auth SSR integration for
    Next.js.
-   Keep service-role credentials server-only. Never prefix them with
    `NEXT_PUBLIC_`.
-   Never trust client-supplied role values.
-   Validate every form and mutation with Zod.
-   Add basic anti-spam protection (honeypot and rate limiting where
    supported).
-   Restrict uploads to approved image MIME types and sensible file-size
    limits.
-   Generate safe file names; never trust user-supplied storage paths.
-   Do not expose private student data. Version 1 should not store
    learner records.
-   Add secure headers and test Content Security Policy before
    production.
-   Have the school review its privacy notice, consent wording and
    obligations under applicable Kenyan data-protection law before
    launch, especially because the website concerns children.

## 3.7 Storage and placeholder lifecycle

Use a Supabase Storage bucket such as `school-media`, with folders: -
`branding/` - `campus/` - `learners/` - `classrooms/` - `teachers/` -
`sports-events/` - `news/`

Initially: - Render local designed placeholder components; no uploaded
photos are required. - Keep the logo at
`public/images/branding/school-logo.png`. - Show a placeholder when no
approved image exists. - Do not create fake image URLs or rely on remote
placeholder services. - Admin uploads approved images later; the public
page then renders the approved image. - Require alt text or prompt the
admin to provide it. - Obtain appropriate permission/consent before
publishing identifiable learner photographs.

## 3.8 Roles

-   `super_admin`: all admin functions, including admin management.
-   `content_admin`: manage website content, gallery, news, events and
    enquiries; cannot manage admin accounts or security settings.

Use server-side role lookup and authorization helpers. Do not rely only
on user-editable metadata.

## 3.9 SEO and performance

-   Unique page title and description per route.
-   Open Graph metadata.
-   `sitemap.ts` and `robots.ts`.
-   Semantic HTML and logical heading hierarchy.
-   Descriptive alt text.
-   Local SEO: Glorious Group of Schools, Sixers, Kitengela, Kajiado
    County, Kenya.
-   No fabricated ratings, reviews, testimonials or structured data.
-   Server rendering for content-led pages.
-   Lazy-load below-the-fold media.
-   Use `next/image` for uploaded images.
-   Avoid unnecessary client-side JavaScript.

## 3.10 Testing

Use Vitest for unit/integration tests and Playwright for browser tests.

Test: - Public route rendering and navigation. - Mobile navigation. -
Admissions validation and successful submission. - Public users cannot
read enquiries. - Admin login/logout and unauthorized route rejection. -
Draft versus published content visibility. - Admin content
create/edit/publish. - Gallery placeholder and upload workflow. - Meal
menu rendering. - Loading, empty, error and success states.

Run lint, typecheck, test suites and production build. Report actual
results; do not claim unrun tests passed.

------------------------------------------------------------------------

# 4. Technology stack

Use stable, mutually compatible versions available when implementation
begins. Inspect the existing project and current official package
documentation before upgrading or installing.

  -----------------------------------------------------------------------
  Layer                   Technology              Purpose
  ----------------------- ----------------------- -----------------------
  Framework               Next.js App Router      Routing, rendering and
                                                  server features

  UI                      React 19+               Component interface

  Language                TypeScript              Type safety

  Styling                 Tailwind CSS 4          Responsive design
                                                  system

  Components              shadcn/ui               Accessible UI
                                                  primitives

  Icons                   lucide-react            Consistent icons

  Forms                   React Hook Form (where  Form state and UX
                          useful)                 

  Validation              Zod                     Runtime validation

  Backend                 Supabase                Managed backend

  Database                Supabase PostgreSQL     Website data

  Authentication          Supabase Auth           Admin authentication

  Storage                 Supabase Storage        Approved school images

  Database types          Supabase CLI-generated  Typed database access
                          types                   

  Monitoring              Sentry                  Production error
                                                  monitoring

  Tests                   Vitest + Playwright     Unit, integration and
                                                  E2E

  Hosting                 Vercel                  Next.js deployment

  Version control         Git + GitHub            Source control
  -----------------------------------------------------------------------

### Architecture choices for version 1

-   Next.js Server Actions and Route Handlers; no separate Express API.
-   Supabase managed PostgreSQL; no local database installation.
-   No Prisma unless a documented requirement appears.
-   No Redis, BullMQ, microservices or Kubernetes.
-   Supabase Auth for administrators only.
-   No parent/student portal, payment gateway or student records in
    version 1.
-   Vercel for frontend/application hosting; Supabase for backend
    services.

### Environment variables

Create `.env.example` with variable names only:

``` env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SENTRY_DSN=
```

Follow the current Supabase SDK's recommended public key naming (anon or
publishable key) consistently. Never commit real secrets or expose the
service-role key to the browser.

------------------------------------------------------------------------

# 5. OpenCode master build prompt

Copy the prompt below into OpenCode after opening the project directory.

## MASTER PROMPT START

You are a senior full-stack architect, product designer, security
engineer and Next.js developer. Build a production-quality website for
**Glorious Group of Schools**, located in Sixers, Kitengela, Kajiado
County, Kenya.

Do not merely describe the solution or generate a static mockup. Inspect
the repository, create an implementation plan, implement the working
application, test it and document it.

### A. Scope

Build a modern, premium, responsive public school website plus secure
admin CMS.

School levels: - Playgroup - PP1 - PP2 - Lower Primary: Grades 1--3 -
Upper Primary: Grades 4--6 - Junior School: Grades 7--9

This is not a full school management system. Do not build student fees,
attendance, examinations, report cards, payroll, student records or
parent/student portals in version 1.

### B. School source-of-truth details

Use: - Name: Glorious Group of Schools - Location: Sixers, Kitengela,
Kajiado County, Kenya - Motto: Education is the key for a better
tomorrow. - Main slogan: Excellence in Learning. Success for Life. -
Supporting tagline: Nurturing Bright Minds, Building Confident
Futures. - Admissions: Admissions Ongoing --- Enquire Today. - Phones:
0708255641 and 0798313906. - Email: gloriousgroupofschool001@gmail.com -
Learning enrichment: computer lessons and German lessons for all
learners from Grade 1 to Grade 9. - Programmes: Glorious German Trip;
Free Fun Day for all learners. - Learner support: Guiding and
counselling services. - Facilities stated: Modern TV Learning Centre,
CCTV surveillance, nurse station and first aid kit. - Nutrition: The
school offers learners a balanced diet.

Do not invent school history, staff names, fees, hours, postal/street
address, registration number, accreditation, academic results,
testimonials, awards, social links, policies or event dates. Omit
missing details or mark them as editable placeholders.

### C. Branding

Use the official logo supplied by the owner. Place it at
`public/images/branding/school-logo.png`. If absent, show a clear logo
placeholder and document where to put the file. Never redraw, distort or
recolour the logo.

Use: - Green `#078C45` - Navy `#124B83` - Deep navy `#0B2F55` - White
`#FFFFFF` - Gold `#D9AD37` - Soft background `#F6F8FA` - Body text
`#263445`

Create a refined school identity: strong typography, generous spacing,
clean surfaces, navy/green primary palette, restrained gold, accessible
contrast, responsive layouts, subtle motion and visible focus states.
Avoid clutter, excessive gradients and generic template styling.

### D. Mandatory image placeholders

The owner explicitly wants placeholders, not real photographs, at this
stage.

Create a reusable `ImagePlaceholder` component for exactly these five
categories: 1. School buildings and compound. 2. Learners in their
school uniforms. 3. Classrooms and computer laboratory. 4. Teachers
interacting with learners. 5. Sports, events and extracurricular
activities.

Each placeholder must include a suitable Lucide icon, category label,
helper text ("School photograph to be added"), neutral surface, subtle
dashed border, school-brand accent, responsive aspect ratio and
accessible text. Support large and compact variants.

Use placeholders in the homepage hero, About, Academics, Facilities,
School Life and Gallery. Gallery must display all five categories before
photos exist. Later, admin uploads of approved photos should replace the
placeholder automatically. Do not use external placeholder-image URLs,
AI-generated school imagery, unrelated stock photos, fake photo URLs or
broken image elements.

### E. Public routes

Implement: - `/` - `/about` - `/academics` - `/academics/playgroup` -
`/academics/pre-primary` - `/academics/lower-primary` -
`/academics/upper-primary` - `/academics/junior-school` -
`/admissions` - `/facilities` - `/school-life` - `/school-meals` -
`/news` - `/news/[slug]` - `/gallery` - `/contact` - `/privacy`

Use shared header, footer and navigation. If a detailed page cannot yet
be populated accurately, create a useful overview or "Information coming
soon" state rather than invented filler.

### F. Homepage

Build sections in this order: 1. Admissions announcement strip. 2.
Header with logo, navigation and admissions CTA. 3. Hero: "Nurturing
Bright Minds, Building Confident Futures." Supporting copy, "Explore Our
School" and "Enquire Today" buttons, campus placeholder. 4. Quick facts:
location and levels only. 5. Welcome/introduction using supplied
content. 6. Learning journey Playgroup through Grade 9. 7. Why Glorious:
learning, character development, creativity and personal growth. 8.
Facilities and learner welfare. 9. German Trip, Free Fun Day, sports and
extracurricular activities. 10. Gallery preview with five placeholders.
11. Balanced diet and learner wellbeing section. 12. Admissions CTA. 13. Contact strip. 14.
Footer with motto and contact details.

### G. Academics, facilities and school life

Academics must represent: - Early childhood: Playgroup, PP1, PP2. -
Lower Primary: Grades 1--3. - Upper Primary: Grades 4--6. - Junior
School: Grades 7--9.

Facilities page: Modern TV Learning Centre, CCTV surveillance, nurse
station and first aid, guidance and counselling. Keep descriptions
editable and subject to school approval.

Learning enrichment: clearly feature computer lessons and German
lessons for all learners from Grade 1 to Grade 9. Present these as
learning opportunities offered by the school; do not invent lesson
timetables, curriculum details or qualifications.

School Life page: German Trip, Free Fun Day, sports and extracurricular
activities. Do not invent dates, trip itineraries or outcomes.

Nutrition section: state that the school offers learners a balanced
diet. Do not publish a weekly menu or specific meal claims.

Contact page: show Sixers, Kitengela, Kajiado County, Kenya; 0708255641;
0798313906; gloriousgroupofschool001@gmail.com. Add click-to-call. Add
WhatsApp links only after confirming the number. Do not invent street
address or social links. If no verified map coordinates are configured,
show location text and a map placeholder rather than a fabricated pin.

### H. Admissions enquiry form

Fields: - Parent/guardian name (required) - Phone number (required) -
Email (optional) - Intended level (required: Playgroup, PP1, PP2, Grades
1--9, Not sure) - Preferred contact method (optional) - Message
(optional) - Consent to be contacted (required)

Validate on the server using Zod. Show accessible inline errors,
loading/duplicate-submit prevention and success/failure states. Store
enquiries in Supabase. Public visitors must not read submissions. Add
honeypot and rate limiting where supported. Do not collect unnecessary
child personal or sensitive data. Link to a privacy notice and require
school approval of consent wording before launch.

### I. Admin CMS

Create `/admin` with: - Admin login/logout. - Dashboard overview. -
Enquiry list and status management: New, Contacted, Follow-up, Closed. -
News create/edit/draft/publish/unpublish/delete. - Events and
announcements management. - Gallery categories and approved photo
uploads. - Image captions, alt text, ordering and removal. - Replace
placeholders with uploaded approved images. - Facilities and academic
description editing. - Weekly meal menu editing. - School contact and
public settings editing.

Roles: - `super_admin`: all permissions. - `content_admin`: content,
gallery, news, events and enquiries; no admin-account or security
management.

No public admin registration and no hardcoded credentials. Document safe
first-admin provisioning. Every protected server mutation must verify
the authenticated user's role; hiding buttons is not authorization.

### J. Technology and architecture

Use stable compatible versions of: - Next.js App Router - React 19+ -
TypeScript - Tailwind CSS 4 - shadcn/ui - lucide-react - Supabase
PostgreSQL, Auth and Storage - Zod - React Hook Form where useful -
Sentry - Vitest - Playwright - Vercel

Use current official Supabase SSR integration for Next.js. Check package
compatibility before installing.

Constraints: - Server Components by default. - Client Components only
for necessary interactivity. - Server Actions/Route Handlers for
mutations. - Supabase managed backend; no local PostgreSQL. - No Prisma
for version 1. - No separate Express API. - No Redis, queues,
microservices or Kubernetes. - Service-role key server-only. - Generate
Supabase TypeScript types from migrations.

### K. Supabase schema and policies

Create migrations for: - `admin_profiles` - `site_settings` -
`admissions_enquiries` - `news_posts` - `events` -
`gallery_categories` - `gallery_images` - `academic_levels` -
`facilities` - `meal_menu`

Use UUIDs, timestamps, constraints, indexes and foreign keys. Seed the
five image categories, academic levels and exact weekday menu.

Enable RLS on every exposed table: - Public reads only published public
content. - Public cannot read enquiries, admin profiles, drafts or
private settings. - Enquiries are inserted only through a validated
server operation or narrowly scoped policy. - Only authorized admins
read/update enquiries and manage content. - Storage allows authorized
admin uploads and public reads only for approved public media. - Do not
trust client-supplied roles. - Do not expose service-role credentials in
browser code.

Use a storage bucket such as `school-media`, with folders for branding,
campus, learners, classrooms, teachers, sports-events and news. Validate
image MIME types and file sizes, generate safe file names and require
alt text. Obtain appropriate permissions before publishing identifiable
learner photos.

### L. SEO, accessibility and performance

Implement unique metadata per page, Open Graph, sitemap, robots,
semantic HTML, logical heading order, alt text, accessible forms,
keyboard navigation, mobile navigation, responsive layouts,
loading/empty/error/success states, a useful 404 page, Next.js image
optimisation and lazy loading.

Use local SEO terms: Glorious Group of Schools, Sixers, Kitengela,
Kajiado County, Kenya. Do not add fake ratings, reviews, testimonials or
structured data.

### M. Testing and release checks

Use Vitest and Playwright. Test: - Public route rendering and
navigation. - Mobile menu. - Admissions validation and successful
submission. - Public users cannot read enquiries. - Admin login/logout
and unauthorized route rejection. - Draft/published visibility. - Admin
content CRUD. - Gallery placeholders and upload workflow. - Meal menu. -
Empty, error and success states.

Run lint, typecheck, tests and production build. Report actual results
only.

### N. Required workflow

**1. Inspect:** Inspect repository, package manager, existing code and
Git status. Preserve working features. Do not overwrite or delete
existing work. Never print secrets.

**2. Plan:** Create `IMPLEMENTATION_PLAN.md` with milestones, acceptance
criteria, dependencies and risks.

**3. Foundation:** Set up/verify Next.js, TypeScript, Tailwind and
shadcn/ui. Create design tokens, shared layout, navigation, logo
handling and all five placeholders.

**4. Public site:** Build responsive public routes and sections using
only supplied school information.

**5. Backend:** Configure Supabase SSR, migrations, RLS, storage
policies, generated types and Zod validation.

**6. CMS:** Implement authentication, role checks, dashboard, content
management, gallery uploads and enquiry workflow.

**7. Quality:** Run lint, typecheck, tests and production build. Fix
issues; do not hide errors.

**8. Documentation:** Update `README.md` with setup, environment
variables, Supabase project setup, migrations, type generation, first
admin provisioning, local development, tests, deployment, logo
installation and replacing image placeholders.

Provide a final implementation report listing features, files changed,
commands run, actual test results and remaining tasks.

### O. Non-negotiable rules

-   Work incrementally and keep the app runnable.
-   Preserve working code and inspect before redesigning.
-   Do not install unnecessary packages.
-   Do not use mock data as real school information.
-   Label seed/demo content.
-   Never commit secrets or bypass RLS.
-   Never expose private enquiries.
-   Never collect unnecessary learner data.
-   Never fabricate school details, images or URLs.
-   Use designed placeholders until approved school photos are provided.
-   Ask only if a genuinely blocking credential or decision is missing;
    otherwise proceed with safe defaults and document assumptions.

Begin by inspecting the workspace and creating `IMPLEMENTATION_PLAN.md`.
Then implement the project in the sequence above.

## MASTER PROMPT END

------------------------------------------------------------------------

# 6. OpenCode implementation workflow

1.  Create and open the project directory:

``` bash
mkdir -p ~/Projects/Glorious-Group-of-Schools
cd ~/Projects/Glorious-Group-of-Schools
```

2.  Place the official logo at:

``` text
public/images/branding/school-logo.png
```

If the source is JPEG, retain its actual `.jpg` extension and update the
application path, or convert it to PNG without changing the artwork.

3.  Save this document in the project root as:

``` text
GLORIOUS_SCHOOL_WEBSITE_PROJECT_PLAN.md
```

4.  Open the project folder in VS Code/OpenCode and run:

``` bash
opencode
```

5.  Give OpenCode this first instruction:

``` text
Read GLORIOUS_SCHOOL_WEBSITE_PROJECT_PLAN.md completely.
Treat it as the approved project specification.
Inspect the repository and create IMPLEMENTATION_PLAN.md first.
Then implement incrementally, preserving existing working code.
Do not skip security, Supabase RLS, responsive design, image placeholders,
testing or documentation. Begin with repository inspection.
```

6.  Review the implementation plan before major architectural changes.
7.  Configure Supabase credentials in `.env.local`; never commit that
    file.
8.  Test the public site and admin dashboard locally before deployment.

------------------------------------------------------------------------

# 7. Launch checklist

## Brand and content

-   [ ] Official logo installed and displayed correctly.
-   [ ] Colours and motto approved.
-   [ ] Phone numbers and email verified.
-   [ ] Location wording verified.
-   [ ] Five image placeholders visible.
-   [ ] Authentic photos added only after approval.
-   [ ] Facilities and programme descriptions approved.
-   [ ] Privacy notice reviewed by the school.

## Functionality

-   [ ] Public pages complete.
-   [ ] Admissions enquiry works.
-   [ ] Admin login works.
-   [ ] Roles and permissions verified.
-   [ ] News and events manageable.
-   [ ] Gallery uploads replace placeholders.
-   [ ] Contact links work.

## Technical

-   [ ] Supabase migrations applied.
-   [ ] RLS policies tested.
-   [ ] Storage policies tested.
-   [ ] Environment variables configured.
-   [ ] Lint and typecheck pass.
-   [ ] Automated tests pass.
-   [ ] Production build succeeds.
-   [ ] Domain and HTTPS configured.
-   [ ] Admin recovery process documented.

------------------------------------------------------------------------

# 8. Future roadmap --- separate scope

After version 1 is stable and the school approves a separate scope,
consider: - Parent communication portal. - Student information
management. - Online application workflow with child-data safeguards. -
Fee statements and payment integration. - Attendance and academic
reporting. - Staff portal. - School calendar and notifications. - M-Pesa
integration.

These are not part of the first release and require separate security,
privacy and operational planning.

**Recommended first release:** polished public school website,
admissions enquiry workflow, five image placeholder categories and
secure admin CMS.
