import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ContentEditor } from "@/components/admin/content-editor";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

export const dynamic = "force-dynamic";

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();

  const supabase = await createClient();
  const { data: post } = await supabase
    .from("news_posts")
    .select("id, title, slug, excerpt, body, status")
    .eq("id", id)
    .maybeSingle();
  if (!post) notFound();

  return (
    <>
      <AdminPageHeader
        title="Edit news item"
        description="Changes appear on the public site when the item is published."
      >
        <Link href="/admin/news" className="text-sm font-semibold text-brand-navy hover:underline">
          ← Back to news
        </Link>
      </AdminPageHeader>
      <ContentEditor
        initial={{
          kind: "news",
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          body: post.body,
          status: post.status,
        }}
      />
    </>
  );
}
