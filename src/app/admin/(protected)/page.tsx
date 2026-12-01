import Link from "next/link";
import { ArrowUpRight, FileText, Image as ImageIcon, Mail } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const [{ count: newEnquiries }, { count: publishedNews }, { count: galleryImages }, { data: recent }] =
    await Promise.all([
      supabase.from("admissions_enquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
      supabase.from("news_posts").select("id", { count: "exact", head: true }).eq("status", "published"),
      supabase.from("gallery_images").select("id", { count: "exact", head: true }).eq("is_published", true),
      supabase
        .from("admissions_enquiries")
        .select("id, parent_name, intended_level, status, created_at")
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

  const stats = [
    { label: "New enquiries", value: newEnquiries ?? 0, icon: Mail, href: "/admin/enquiries" },
    { label: "Published news", value: publishedNews ?? 0, icon: FileText, href: "/admin/news" },
    { label: "Approved photos", value: galleryImages ?? 0, icon: ImageIcon, href: "/admin/gallery" },
  ];

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="An overview of enquiries and published content."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="surface-card p-5">
            <div className="flex items-center justify-between">
              <stat.icon className="h-5 w-5 text-brand-navy" aria-hidden="true" />
              <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </div>
            <p className="mt-4 text-3xl font-bold text-brand-deep">{stat.value}</p>
            <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
          </Link>
        ))}
      </div>

      <section className="surface-card mt-7 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-brand-deep">Recent enquiries</h2>
          <Link href="/admin/enquiries" className="text-sm font-semibold text-brand-navy hover:underline">
            View all
          </Link>
        </div>
        {recent && recent.length > 0 ? (
          <ul className="mt-4 divide-y divide-brand-line">
            {recent.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="text-sm font-medium text-brand-deep">{item.parent_name}</p>
                  <p className="text-xs text-slate-500">{item.intended_level}</p>
                </div>
                <Badge variant={item.status === "new" ? "green" : "neutral"}>
                  {item.status.replace("_", " ")}
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-slate-500">
            No enquiries have been submitted yet.
          </p>
        )}
      </section>
    </>
  );
}
