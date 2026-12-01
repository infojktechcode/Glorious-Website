import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ContentEditor } from "@/components/admin/content-editor";

export default function NewEventPage() {
  return (
    <>
      <AdminPageHeader
        title="New event"
        description="Add an event or announcement with approved wording only."
      >
        <Link href="/admin/events" className="text-sm font-semibold text-brand-navy hover:underline">
          ← Back to events
        </Link>
      </AdminPageHeader>
      <ContentEditor
        initial={{
          kind: "event",
          title: "",
          slug: "",
          description: "",
          eventDate: "",
          status: "draft",
        }}
      />
    </>
  );
}
