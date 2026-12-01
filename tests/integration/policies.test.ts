import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const schema = readFileSync(
  new URL("../../supabase/migrations/0001_schema.sql", import.meta.url),
  "utf8",
);
const rls = readFileSync(
  new URL("../../supabase/migrations/0002_rls.sql", import.meta.url),
  "utf8",
);
const storage = readFileSync(
  new URL("../../supabase/migrations/0003_storage.sql", import.meta.url),
  "utf8",
);
const seed = readFileSync(
  new URL("../../supabase/migrations/0004_seed.sql", import.meta.url),
  "utf8",
);
const grants = readFileSync(
  new URL("../../supabase/migrations/0005_explicit_grants.sql", import.meta.url),
  "utf8",
);
const curriculum = readFileSync(
  new URL("../../supabase/migrations/0007_curriculum_content.sql", import.meta.url),
  "utf8",
);

const exposedTables = [
  "admin_profiles",
  "site_settings",
  "admissions_enquiries",
  "news_posts",
  "events",
  "gallery_categories",
  "gallery_images",
  "academic_levels",
  "facilities",
];

describe("Supabase migration security assertions", () => {
  it("enables RLS on every exposed table", () => {
    for (const table of exposedTables) {
      expect(rls).toContain(`alter table public.${table} enable row level security;`);
    }
  });

  it("never grants the public an insert policy on enquiries", () => {
    const enquiryPolicies = rls
      .split("\n")
      .filter((line) => line.includes("on public.admissions_enquiries"));
    expect(enquiryPolicies.some((line) => /for insert/i.test(line))).toBe(false);
  });

  it("restricts public reads to published or active rows", () => {
    expect(rls).toMatch(/create policy "news_public_published"[\s\S]*status = 'published'/);
    expect(rls).toMatch(/create policy "events_public_published"[\s\S]*status = 'published'/);
    expect(rls).toMatch(/create policy "gallery_images_public_published"[\s\S]*is_published/);
    expect(rls).toMatch(/create policy "gallery_categories_public_active"[\s\S]*using \(is_active\)/);
    expect(rls).toMatch(/create policy "levels_public_published"[\s\S]*using \(is_published\)/);
  });

  it("gates admin policies behind server-verifiable roles", () => {
    expect(rls).toContain("security definer");
    expect(rls).toContain("set search_path = public, pg_temp");
    expect(rls).toContain("grant execute on function public.is_admin() to authenticated;");
    expect(rls).toContain("revoke all on function public.is_admin() from public, anon;");
  });

  it("restricts public storage reads to approved media", () => {
    expect(storage).toContain("create policy \"public_read_approved_media\" on storage.objects");
    expect(storage).toContain("gi.is_published");
    expect(storage).toContain("'branding', 'news'");
    expect(storage).toContain("public.is_admin()");
  });

  it("explicitly grants Data API access after the 2026-10-30 platform change", () => {
    expect(grants).toContain("grant usage on schema public to anon, authenticated, service_role;");
    for (const table of exposedTables) {
      expect(grants).toMatch(
        new RegExp(`grant select on table[\\s\\S]*?${table}[\\s\\S]*?to authenticated;`),
      );
    }
    expect(grants).toContain("from anon;");
    expect(grants).toContain("grant update on public.admissions_enquiries to authenticated;");
    expect(grants).toContain("to service_role;");
  });

  it("secures the new academic programmes table with RLS and grants", () => {
    expect(curriculum).toContain(
      "alter table public.academic_programmes enable row level security;",
    );
    expect(curriculum).toMatch(
      /create policy "programmes_public_published"[\s\S]*using \(is_published\)/,
    );
    expect(curriculum).toMatch(
      /create policy "programmes_admin_manage"[\s\S]*public\.is_admin\(\)[\s\S]*with check \(public\.is_admin\(\)\)/,
    );
    expect(curriculum).toContain("grant select on public.academic_programmes to anon;");
    expect(curriculum).toContain(
      "grant select, insert, update, delete on public.academic_programmes to authenticated;",
    );
    expect(curriculum).toContain("bucket_id = 'school-media'");
    expect(curriculum).toContain("(storage.foldername(name))[1] = 'academics'");
  });

  it("omits the removed weekly meal menu entirely", () => {
    expect(schema).not.toContain("meal_menu");
    expect(seed).not.toContain("meal_menu");
    expect(schema.toLowerCase()).not.toContain("weekly menu");
  });

  it("seeds exactly the five approved gallery categories", () => {
    const categorySection = seed.split("on conflict (slug) do nothing;")[0] ?? "";
    const inserts = categorySection.match(/^\s*\(\s*'/gm) ?? [];
    expect(inserts).toHaveLength(5);
  });
});
