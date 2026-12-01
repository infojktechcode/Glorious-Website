import { levels, type LevelInfo } from "@/lib/content/levels";
import {
  schoolProgrammes,
  type ProgrammeInfo,
  type StageSlug,
} from "@/lib/content/curriculum";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";
import { isSafeStoragePath } from "@/lib/validations/common";
import type { Json } from "@/types/database";

function asStringArray(value: Json): string[] | null {
  if (!Array.isArray(value)) return null;
  const items = value.filter((item): item is string => typeof item === "string");
  return items.length > 0 ? items : null;
}

function publicImageUrl(path: string | null): string | null {
  if (!path || !isSafeStoragePath(path)) return null;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return base
    ? `${base.replace(/\/$/, "")}/storage/v1/object/public/school-media/${path}`
    : null;
}

/**
 * Published level rows override the approved static defaults. If Supabase is
 * unavailable, the site keeps working with the reviewed static content.
 */
export async function getAcademicLevels(): Promise<LevelInfo[]> {
  const defaults = levels.map((level) => ({ ...level }));
  if (!isSupabaseConfigured()) return defaults;

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("academic_levels")
      .select("*")
      .eq("is_published", true);
    if (error || !data) return defaults;

    const bySlug = new Map(data.map((row) => [row.slug, row]));
    // The database is authoritative once it is reachable: a stage that an
    // admin unpublished must not fall back to the static default.
    return defaults.flatMap((level) => {
      const row = bySlug.get(level.slug);
      if (!row) return [];
      return [
        {
          ...level,
          name: row.name || level.name,
          grades: row.grades_label || level.grades,
          description: row.description || level.description,
          detail: asStringArray(row.objectives) ?? level.detail,
          objectives: asStringArray(row.objectives) ?? level.objectives,
          approach: row.learning_approach || level.approach,
          activities: asStringArray(row.activities) ?? level.activities,
        } satisfies LevelInfo,
      ];
    });
  } catch {
    return defaults;
  }
}

export interface AcademicProgrammeView extends ProgrammeInfo {
  imageUrl: string | null;
}

export async function getAcademicProgrammes(): Promise<AcademicProgrammeView[]> {
  const defaults = schoolProgrammes.map((programme) => ({
    ...programme,
    imageUrl: null as string | null,
  }));
  if (!isSupabaseConfigured()) return defaults;

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("academic_programmes")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error || !data) return defaults;

    const bySlug = new Map(data.map((row) => [row.slug, row]));
    // An admin-unpublished programme must disappear from the public site.
    return defaults.flatMap((programme) => {
      const row = bySlug.get(programme.slug);
      if (!row) return [];
      return [
        {
          ...programme,
          title: row.title || programme.title,
          description: row.description || programme.description,
          objectives: asStringArray(row.objectives) ?? programme.objectives,
          approach: row.approach || programme.approach,
          activities: asStringArray(row.activities) ?? programme.activities,
          officialStatus: row.official_status || programme.officialStatus,
          imageUrl: publicImageUrl(row.image_path),
        } satisfies AcademicProgrammeView,
      ];
    });
  } catch {
    return defaults;
  }
}

export function isStageSlug(slug: string): slug is StageSlug {
  return levels.some((level) => level.slug === slug);
}
