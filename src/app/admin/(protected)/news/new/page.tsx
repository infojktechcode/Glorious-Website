import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ContentEditor } from "@/components/admin/content-editor";

export default function NewNewsPage() {
  return (
    <>
      <AdminPageHeader
        title="New news item"
        description="Write concise, approved content. HTML is not accepted."
      >
        <Link href="/admin/news" className="text-sm font-semibold text-brand-navy hover:underline">
          ← Back to news
        </Link>
      </AdminPageHeader>
      <ContentEditor
        initial={{
          kind: "news",
          title: "",
          slug: "",
          excerpt: "",
          body: "",
          status: "draft",
        }}
      />
    </>
  );
}
