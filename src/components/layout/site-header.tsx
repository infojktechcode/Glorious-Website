"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { publicNav, school } from "@/lib/content/school";
import type { PublicSettings } from "@/features/content/settings-queries";
import { cn, toTelHref } from "@/lib/utils";

export function SiteHeader({ settings }: { settings: PublicSettings }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const primaryPhone = settings.phones[0] ?? school.phones[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function isActive(href: string): boolean {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white/95 shadow-[0_1px_0_rgba(21,54,87,0.08)] backdrop-blur transition-all duration-300",
        scrolled && "header-scrolled",
      )}
    >
      <AnnouncementBar text={settings.announcement} />
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => setOpen(false)}
          aria-label={`${school.name} — home`}
        >
          <Image
            src="/images/branding/school-logo.jpg"
            alt=""
            width={46}
            height={46}
            priority
            className="h-[2.875rem] w-[2.875rem] rounded-full object-contain"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block text-[0.95rem] font-bold text-brand-deep">
              {school.name}
            </span>
            <span className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-brand-green">
              {settings.location.split(",")[0]}
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {publicNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "nav-link rounded-md px-3 py-2 text-[0.82rem] font-semibold text-brand-ink transition-colors hover:bg-brand-soft hover:text-brand-navy",
                isActive(item.href) && "bg-brand-soft text-brand-navy",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={toTelHref(primaryPhone)}
            className="flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {primaryPhone}
          </a>
          <Button asChild variant="green" size="sm" className="cta-pulse">
            <Link href="/admissions">{school.admissionsCta}</Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-line text-brand-navy lg:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="toast-in border-t border-brand-line bg-white/95 backdrop-blur-lg lg:hidden"
        >
          <div className="container-site grid gap-1 py-4">
            {publicNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2.5 text-sm font-semibold text-brand-ink hover:bg-brand-soft",
                  isActive(item.href) && "bg-brand-soft text-brand-navy",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild variant="green" className="mt-2">
              <Link href="/admissions" onClick={() => setOpen(false)}>
                {school.admissionsCta}
              </Link>
            </Button>
            <a
              href={toTelHref(primaryPhone)}
              className="mt-1 inline-flex items-center justify-center gap-2 text-sm font-semibold text-brand-navy"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {primaryPhone}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
