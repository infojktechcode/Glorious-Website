"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import {
  academicsMenu,
  isNavDivider,
  publicNav,
} from "@/lib/content/navigation";
import { school } from "@/lib/content/school";
import type { PublicSettings } from "@/features/content/settings-queries";
import { cn, toTelHref } from "@/lib/utils";

/** Indices of the real links; the divider is skipped by arrow-key navigation. */
const focusableIndexes = academicsMenu
  .map((item, index) => (isNavDivider(item) ? -1 : index))
  .filter((index) => index >= 0);

interface AcademicsMenuProps {
  pathname: string;
  mobile?: boolean;
  onNavigate?: () => void;
  linkClassName: string;
}

/** Academics label links to /academics; the adjacent button owns the dropdown. */
function AcademicsMenu({
  pathname,
  mobile = false,
  onNavigate,
  linkClassName,
}: AcademicsMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const skipFocusOpen = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function scheduleClose() {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  }

  useEffect(() => clearCloseTimer, []);

  function closeMenu(returnFocus = false) {
    clearCloseTimer();
    setOpen(false);
    if (returnFocus) {
      skipFocusOpen.current = true;
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }

  function focusAt(position: number) {
    const index = focusableIndexes[position];
    if (index === undefined) return;
    itemRefs.current[index]?.focus();
  }

  function openAt(position: number) {
    setOpen(true);
    requestAnimationFrame(() => focusAt(position));
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openAt(0);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openAt(focusableIndexes.length - 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
    }
    // Enter and Space fire the button's click handler below.
  }

  function onItemKeyDown(event: KeyboardEvent<HTMLAnchorElement>, position: number) {
    const last = focusableIndexes.length - 1;
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = position === last ? 0 : position + 1;
      focusAt(next);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const previous = position === 0 ? last : position - 1;
      focusAt(previous);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusAt(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusAt(last);
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => {
        if (!mobile) {
          clearCloseTimer();
          setOpen(true);
        }
      }}
      onMouseLeave={() => {
        if (mobile) return;
        if (containerRef.current?.contains(document.activeElement)) return;
        scheduleClose();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <div className={cn("flex items-center", mobile && "justify-between")}>
        <Link
          href="/academics"
          onClick={onNavigate}
          aria-current={pathname.startsWith("/academics") ? "page" : undefined}
          className={cn(linkClassName, mobile && "flex-1")}
        >
          Academics
        </Link>
        <button
          ref={triggerRef}
          type="button"
          aria-label={open ? "Close academics menu" : "Open academics menu"}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => (open ? closeMenu() : setOpen(true))}
          onKeyDown={onTriggerKeyDown}
          onFocus={() => {
            if (skipFocusOpen.current) {
              skipFocusOpen.current = false;
              return;
            }
            if (!mobile) setOpen(true);
          }}
          className={cn(
            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-brand-navy transition-colors hover:bg-brand-soft focus-visible:outline-brand-gold",
            mobile ? "ml-2" : "ml-0.5",
          )}
        >
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      </div>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Academics"
          className={cn(
            "z-50 rounded-xl border border-brand-line bg-white p-2 shadow-lg",
            mobile
              ? "ml-3 mt-2 grid gap-0.5"
              : "absolute left-0 top-full mt-2 w-max min-w-[260px]",
          )}
        >
          {!mobile ? (
            <span aria-hidden="true" className="absolute -top-2 left-0 right-0 h-2" />
          ) : null}
          {academicsMenu.map((item, index) =>
            isNavDivider(item) ? (
              <div key="divider" className="pt-1">
                <div role="separator" className="h-px bg-brand-line" />
                <p className="px-3.5 pb-1 pt-2 text-[0.65rem] font-semibold uppercase tracking-wider text-slate-500">
                  Enrichment lessons
                </p>
              </div>
            ) : (
              <Link
                key={item.href}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                role="menuitem"
                href={item.href}
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                onKeyDown={(event) => {
                  const position = focusableIndexes.indexOf(index);
                  onItemKeyDown(event, position);
                }}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block w-full whitespace-nowrap rounded-lg px-3.5 py-2.5 text-[0.82rem] font-semibold text-brand-deep hover:bg-brand-soft hover:text-brand-navy focus-visible:bg-brand-soft focus-visible:text-brand-navy focus-visible:outline-brand-gold aria-[current=page]:bg-brand-soft"
              >
                {item.label}
              </Link>
            ),
          )}
        </div>
      ) : null}
    </div>
  );
}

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
          {publicNav.map((item) => {
            const linkClassName = cn(
              "nav-link rounded-md px-3 py-2 text-[0.82rem] font-semibold text-brand-ink transition-colors hover:bg-brand-soft hover:text-brand-navy focus-visible:outline-brand-gold",
              isActive(item.href) && "bg-brand-soft text-brand-navy",
            );
            return item.menu === "academics" ? (
              <AcademicsMenu
                key={item.href}
                pathname={pathname}
                linkClassName={linkClassName}
              />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={linkClassName}
              >
                {item.label}
              </Link>
            );
          })}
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-line text-brand-navy focus-visible:outline-brand-gold lg:hidden"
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
            {publicNav.map((item) => {
              const linkClassName = cn(
                "rounded-md px-3 py-2.5 text-sm font-semibold text-brand-ink hover:bg-brand-soft focus-visible:outline-brand-gold",
                isActive(item.href) && "bg-brand-soft text-brand-navy",
              );
              return item.menu === "academics" ? (
                <AcademicsMenu
                  key={item.href}
                  pathname={pathname}
                  mobile
                  linkClassName={linkClassName}
                  onNavigate={() => setOpen(false)}
                />
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={linkClassName}
                >
                  {item.label}
                </Link>
              );
            })}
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
