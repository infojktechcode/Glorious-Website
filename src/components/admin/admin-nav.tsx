"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  FileText,
  Images,
  LayoutDashboard,
  Mail,
  Settings,
  Sparkles,
  UsersRound,
} from "lucide-react";
import type { AdminRole } from "@/types/database";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/enquiries", label: "Enquiries", icon: Mail },
  { href: "/admin/news", label: "News", icon: FileText },
  { href: "/admin/events", label: "Events", icon: CalendarDays },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/facilities", label: "Facilities", icon: Sparkles },
  { href: "/admin/academics", label: "Academics", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings, superOnly: true },
  { href: "/admin/users", label: "Admin users", icon: UsersRound, superOnly: true },
] as const;

export function AdminNav({ role }: { role: AdminRole }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin navigation" className="space-y-1">
      {links.map((link) => {
        if ("superOnly" in link && link.superOnly && role !== "super_admin") return null;
        const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:bg-white/10 hover:text-white",
              active && "bg-white/15 text-white shadow-sm ring-1 ring-white/10",
            )}
          >
            {active ? (
              <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-brand-gold" aria-hidden="true" />
            ) : null}
            <link.icon className="h-4 w-4" aria-hidden="true" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
