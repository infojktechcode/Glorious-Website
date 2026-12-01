import { AdminPageHeader } from "@/components/admin/page-header";
import {
  LevelEditor,
  ProgrammeEditor,
  type LevelRecord,
  type ProgrammeRecord,
} from "@/components/admin/academic-content-manager";
import { curriculumReviewedOn, schoolProgrammes } from "@/lib/content/curriculum";
import { levels } from "@/lib/content/levels";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

export const dynamic = "force-dynamic";

function strings(value: Json): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export default async function AdminAcademicsPage() {
  const supabase = await createClient();
  const [{ data: levelRows }, { data: programmeRows }] = await Promise.all([
    supabase.from("academic_levels").select("*").order("sort_order", { ascending: true }),
    supabase.from("academic_programmes").select("*").order("sort_order", { ascending: true }),
  ]);

  const levelBySlug = new Map((levelRows ?? []).map((row) => [row.slug, row]));
  const levelRecords: LevelRecord[] = levels.map((level) => {
    const row = levelBySlug.get(level.slug);
    return {
      id: row?.id ?? "",
      slug: level.slug,
      name: row?.name ?? level.name,
      gradesLabel: row?.grades_label ?? level.grades,
      description: row?.description ?? level.description,
      objectives: row ? strings(row.objectives) : level.objectives,
      activities: row ? strings(row.activities) : level.activities,
      approach: row?.learning_approach ?? level.approach,
      learningAreas: row ? strings(row.learning_areas) : [],
      officialReference: row?.official_reference ?? "",
      reviewDate: row?.curriculum_review_date ?? "",
      imagePath: row?.image_path ?? "",
      sortOrder: row?.sort_order ?? 0,
      isPublished: row?.is_published ?? true,
    };
  });

  const programmeBySlug = new Map((programmeRows ?? []).map((row) => [row.slug, row]));
  const programmeRecords: ProgrammeRecord[] = schoolProgrammes.map((programme) => {
    const row = programmeBySlug.get(programme.slug);
    return {
      slug: programme.slug,
      title: row?.title ?? programme.title,
      description: row?.description ?? programme.description,
      objectives: row ? strings(row.objectives) : [...programme.objectives],
      activities: row ? strings(row.activities) : [...programme.activities],
      approach: row?.approach ?? programme.approach,
      officialStatus: row?.official_status ?? programme.officialStatus,
      imagePath: row?.image_path ?? "",
      sortOrder: row?.sort_order ?? 0,
      isPublished: row?.is_published ?? true,
    };
  });

  return (
    <>
      <AdminPageHeader
        title="Academics & curriculum"
        description="Edit programme overviews, objectives, activities, grade labels and publication state. Curriculum information was last reviewed on"
      />

      <div className="mb-7 rounded-xl border border-brand-line bg-white p-5">
        <p className="text-sm text-slate-600">
          Curriculum information reviewed: <strong>{curriculumReviewedOn}</strong>.
          Official learning-area lists are sourced from KICD and maintained in code;
          school notes and programme descriptions can be edited below.
        </p>
      </div>

      <section>
        <h2 className="heading-display mb-4 text-xl">School programmes</h2>
        <div className="space-y-4">
          {programmeRecords.map((programme) => (
            <ProgrammeEditor key={programme.slug} programme={programme} />
          ))}
        </div>
      </section>

      <section className="mt-9">
        <h2 className="heading-display mb-4 text-xl">Academic stages & grades</h2>
        <div className="space-y-4">
          {levelRecords.map((level) => (
            <LevelEditor key={level.slug} level={level} />
          ))}
        </div>
      </section>
    </>
  );
}
