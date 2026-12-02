import Link from "next/link";
import { ArrowUpRight, CalendarDays, FileText, Image as ImageIcon, Mail, UsersRound } from "lucide-react";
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
          <Link key={stat.label} href={stat.href} className="surface-card relative overflow-hidden p-5">
            <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand-green to-brand-gold" aria-hidden="true" />
            <div className="flex items-center justify-between">
              <span data-card-icon="" className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy/8 text-brand-navy">
                <stat.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </div>
            <p className="mt-4 text-3xl font-bold text-brand-deep">{stat.value}</p>
            <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
          </Link>
        ))}
      </div>

      <section className="mt-7" aria-labelledby="quick-actions-heading">
        <h2 id="quick-actions-heading" className="heading-display mb-4 text-xl">Quick actions</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/admin/news", label: "Write news", icon: FileText },
            { href: "/admin/events", label: "Add event", icon: CalendarDays },
            { href: "/admin/gallery", label: "Upload photo", icon: ImageIcon },
            { href: "/admin/users", label: "Manage staff", icon: UsersRound },
          ].map((action) => (
            <Link key={action.href} href={action.href} className="surface-card flex items-center gap-3 p-4 text-sm font-semibold text-brand-deep">
              <span data-card-icon="" className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                <action.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              {action.label}
              <ArrowUpRight className="ml-auto h-4 w-4 text-brand-navy" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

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
