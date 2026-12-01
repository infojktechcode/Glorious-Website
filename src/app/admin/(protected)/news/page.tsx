import Link from "next/link";
import { Pencil } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deleteNews } from "@/features/content/actions";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminNewsPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("news_posts")
    .select("id, title, slug, status, published_at")
    .order("created_at", { ascending: false });

  return (
    <>
      <AdminPageHeader
        title="News"
        description="Create, edit, publish and remove news items. Only published items appear on the public site."
      >
        <Button asChild variant="green">
          <Link href="/admin/news/new">New news item</Link>
        </Button>
      </AdminPageHeader>

      {posts && posts.length > 0 ? (
        <ul className="space-y-3">
          {posts.map((post) => (
            <li
              key={post.id}
              className="surface-card flex flex-wrap items-center justify-between gap-3 p-4"
            >
              <div>
                <p className="font-semibold text-brand-deep">{post.title}</p>
                <p className="mt-0.5 text-xs text-slate-500">/{post.slug}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={post.status === "published" ? "green" : "neutral"}>
                  {post.status}
                </Badge>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/admin/news/${post.id}`}>
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </Link>
                </Button>
                <DeleteButton action={deleteNews.bind(null, post.id)} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No news items yet"
          description="Create your first news item using the button above."
        />
      )}
    </>
  );
}
