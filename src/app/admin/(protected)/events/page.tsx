import Link from "next/link";
import { Pencil } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deleteEvent } from "@/features/content/actions";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const supabase = await createClient();
  const { data: events } = await supabase
    .from("events")
    .select("id, title, slug, status, event_date")
    .order("created_at", { ascending: false });

  return (
    <>
      <AdminPageHeader
        title="Events & announcements"
        description="Manage events and announcements. Do not invent dates; leave the date blank if it is not confirmed."
      >
        <Button asChild variant="green">
          <Link href="/admin/events/new">New event</Link>
        </Button>
      </AdminPageHeader>

      {events && events.length > 0 ? (
        <ul className="space-y-3">
          {events.map((event) => (
            <li
              key={event.id}
              className="surface-card flex flex-wrap items-center justify-between gap-3 p-4"
            >
              <div>
                <p className="font-semibold text-brand-deep">{event.title}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {event.event_date ?? "No date set"} · /{event.slug}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={event.status === "published" ? "green" : "neutral"}>
                  {event.status}
                </Badge>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/admin/events/${event.id}`}>
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </Link>
                </Button>
                <DeleteButton action={deleteEvent.bind(null, event.id)} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No events yet"
          description="Create an event or announcement using the button above."
        />
      )}
    </>
  );
}
