import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ContentEditor } from "@/components/admin/content-editor";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();

  const supabase = await createClient();
  const { data: event } = await supabase
    .from("events")
    .select("id, title, slug, description, event_date, status")
    .eq("id", id)
    .maybeSingle();
  if (!event) notFound();

  return (
    <>
      <AdminPageHeader title="Edit event" description="Update the event details.">
        <Link href="/admin/events" className="text-sm font-semibold text-brand-navy hover:underline">
          ← Back to events
        </Link>
      </AdminPageHeader>
      <ContentEditor
        initial={{
          kind: "event",
          id: event.id,
          title: event.title,
          slug: event.slug,
          description: event.description,
          eventDate: event.event_date ?? "",
          status: event.status,
        }}
      />
    </>
  );
}
