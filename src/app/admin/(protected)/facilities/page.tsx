import { AdminPageHeader } from "@/components/admin/page-header";
import { SimpleRecordEditor } from "@/components/admin/simple-record-editor";
import { createClient } from "@/lib/supabase/server";
import type { IconKey } from "@/lib/content/facilities";

export const dynamic = "force-dynamic";

export default async function AdminFacilitiesPage() {
  const supabase = await createClient();
  const { data: facilities } = await supabase
    .from("facilities")
    .select("id, title, description, icon_key, sort_order, is_published")
    .order("sort_order", { ascending: true });

  return (
    <>
      <AdminPageHeader
        title="Facilities"
        description="Edit the descriptions of school-approved facilities."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {(facilities ?? []).map((facility) => (
          <section key={facility.id} className="surface-card p-5">
            <SimpleRecordEditor
              initial={{
                kind: "facility",
                id: facility.id,
                title: facility.title,
                description: facility.description,
                iconKey: facility.icon_key as IconKey,
                sortOrder: facility.sort_order,
                isPublished: facility.is_published,
              }}
            />
          </section>
        ))}
      </div>
    </>
  );
}
