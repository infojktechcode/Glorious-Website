# Live Supabase Integration Test Plan

**Status: PREPARED, NOT EXECUTED.** These tests require a configured Supabase
project and rotated credentials, which are not available in this environment.
Do not report any of these cases as passed until they have been run against a
real project. Use a **staging/branch database**, not production, for writes.

## Prerequisites

1. Supabase project created; all five migrations applied (`0001`–`0005`).
2. `.env.local` (local) or Vercel environment variables set with public URL/key,
   service-role key, `NEXT_PUBLIC_SITE_URL` pointing to the test deployment.
3. Auth Email provider enabled; public sign-ups off; Site URL and redirect URLs
   set; custom SMTP working (invitations must be deliverable).
4. `school-media` bucket exists with the migration's policies.
5. One `super_admin` and one `content_admin` account provisioned per
   `SUPABASE_SETUP.md`.
6. Test data uses clearly labelled dummy values; never use real learner data.

Run `npm run dev` (or use the preview deployment) and `npm run build` first.
Record the date, deployment URL, project ref and tester for each run.

---

## Test cases

### L1 — Admin login and logout

| Step | Action | Expected result |
|---|---|---|
| 1 | Visit `/admin` while signed out | Redirect to `/admin/login` |
| 2 | Submit wrong password | Inline error "Invalid email or password."; no session cookie |
| 3 | Sign in as `super_admin` | Redirect to `/admin`; dashboard loads; header shows role |
| 4 | Reload `/admin/enquiries` | Session persists; no redirect loop |
| 5 | Click "Sign out" | Redirect to `/admin/login`; `/admin` is inaccessible again |

SQL check: `select count(*) from auth.sessions where user_id = …` should drop
after sign-out (or use Auth → Users → Sessions).

### L2 — Role permissions

| Step | Action | Expected result |
|---|---|---|
| 1 | Sign in as `content_admin` | Dashboard loads |
| 2 | Visit `/admin/settings` | Redirected to `/admin?reason=forbidden` |
| 3 | Visit `/admin/users` | Redirected to `/admin?reason=forbidden` |
| 4 | Call `saveSetting()` directly (browser devtools action invocation) | Rejected server-side; no DB change |
| 5 | `content_admin` creates and publishes a news item | Succeeds |
| 6 | `super_admin` invites a new `content_admin` | Invitation email arrives; `admin_profiles` row has correct role |

SQL check:

```sql
select display_name, role from public.admin_profiles order by created_at;
```

Also verify the RLS helper cannot be called by anon:

```sql
-- Run as anon in the SQL editor's role selector: must be denied
select public.is_admin();
```

### L3 — Admissions enquiry submission (public)

| Step | Action | Expected result |
|---|---|---|
| 1 | Submit empty form | Inline errors for name, phone, level, consent; no DB row |
| 2 | Submit invalid phone (`abc`) | Validation error; no DB row |
| 3 | Submit unchecked consent | Validation error; no DB row |
| 4 | Fill honeypot hidden field via devtools and submit | Success message but **no DB row** |
| 5 | Submit valid enquiry with consent | Success message; one row inserted |
| 6 | As anon, query `admissions_enquiries` via REST/anon key | `0` rows / permission denied |
| 7 | Check the row's shape | `status='new'`, `consent_to_contact=true`, optional empties stored as `null` |

SQL check:

```sql
select parent_name, intended_level, status, consent_to_contact
from public.admissions_enquiries order by created_at desc limit 5;
```

### L4 — Enquiry management

| Step | Action | Expected result |
|---|---|---|
| 1 | Sign in as `content_admin`; open `/admin/enquiries` | Test enquiry listed |
| 2 | Change status to `contacted`, then `follow_up`, `closed` | Each change persists after reload |
| 3 | Attempt an invalid status via direct action call | Rejected by Zod; no change |
| 4 | Verify `updated_at` changes on status update | Trigger updates timestamp |

### L5 — News creation and publishing

| Step | Action | Expected result |
|---|---|---|
| 1 | Create a news item as **draft** | Saved; not visible at `/news` or in `sitemap.xml` |
| 2 | Edit and publish it | Appears at `/news` and `/news/<slug>` |
| 3 | Verify plain-text body | Paragraphs render as text; pasted `<script>` is rejected by validation and never rendered |
| 4 | Unpublish | Disappears from public pages |
| 5 | Delete | Row removed; public list empty |
| 6 | Anon REST query for drafts | `0` rows |

SQL check:

```sql
select slug, status, published_at from public.news_posts order by created_at desc;
```

### L6 — Gallery image upload

| Step | Action | Expected result |
|---|---|---|
| 1 | Upload a JPEG ≤ 5 MB with alt text into "School Buildings & Compound" | Object appears in `school-media/campus/` with a UUID filename; DB row created |
| 2 | Leave image unpublished | Public gallery still shows the placeholder |
| 3 | Publish it and set sort order/caption | Public gallery replaces placeholder with the photo; alt text present |
| 4 | Upload `.svg`, `.exe`, or a 6 MB file | Rejected (MIME/size validation) |
| 5 | Try an upload with empty alt text | Rejected |
| 6 | Remove the image | DB row and storage object removed; placeholder returns |

SQL check:

```sql
select storage_path, is_published, alt_text from public.gallery_images;
select name, bucket_id from storage.objects where bucket_id = 'school-media';
```

Note: because the bucket is public, confirm the **operational** rule that only
approved photos are ever uploaded (see `SUPABASE_SETUP.md` section 4).

### L7 — Facilities and academic content management

| Step | Action | Expected result |
|---|---|---|
| 1 | Edit a facility description in `/admin/facilities` | DB row updated; `updated_at` unchanged for facilities (no trigger) but value persists |
| 2 | Unpublish a facility | RLS hides it from anon; public static page still shows approved wording |
| 3 | Edit an academic level description | DB row updated and `updated_at` changes |
| 4 | Reload public `/facilities` and `/academics` | **Known gap:** public pages currently use approved static constants, so these edits are not reflected. Record this as a finding, not a pass. |

This last step is a deliberate design limitation to document, not to hide.

### L8 — Website settings

| Step | Action | Expected result |
|---|---|---|
| 1 | Sign in as `super_admin`; edit `school_motto` in `/admin/settings` | Row updated; `updated_by` = your user id |
| 2 | Sign in as `content_admin`; visit `/admin/settings` | Redirected (super-admin only) |
| 3 | Try to save a setting with HTML via direct action call | Rejected by Zod |
| 4 | Reload public site | **Known gap:** public text still comes from static approved constants |

### L9 — Unauthorized access attempts

| Step | Action | Expected result |
|---|---|---|
| 1 | Anon REST read of `admin_profiles`, `site_settings`, `admissions_enquiries` | 0 rows / permission denied |
| 2 | Anon REST read of draft news/events | 0 rows |
| 3 | Anon REST INSERT into `admissions_enquiries` | Denied (no insert policy; service role only) |
| 4 | Anon REST INSERT into `news_posts` | Denied |
| 5 | `content_admin` calls `inviteAdminUser()` | Rejected server-side |
| 6 | Forged cross-origin POST to a Server Action | Rejected by origin check (401/403) |
| 7 | Direct GET of an unpublished gallery image URL | May succeed due to public bucket — record as accepted residual risk per setup doc |

---

## Test run record template

```text
Date:
Tester:
Supabase project ref:
Deployment URL:
Migration versions applied:
L1  PASS / FAIL / BLOCKED   Notes:
L2  PASS / FAIL / BLOCKED   Notes:
L3  PASS / FAIL / BLOCKED   Notes:
L4  PASS / FAIL / BLOCKED   Notes:
L5  PASS / FAIL / BLOCKED   Notes:
L6  PASS / FAIL / BLOCKED   Notes:
L7  PASS / FAIL / BLOCKED   Notes:
L8  PASS / FAIL / BLOCKED   Notes:
L9  PASS / FAIL / BLOCKED   Notes:
Open defects:
```

## Cleanup

Delete all test enquiries, news posts, gallery images and storage objects after
the run, and remove invited test users from Auth and `admin_profiles`.
