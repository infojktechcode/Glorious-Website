import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { signOut } from "@/features/auth/actions";
import { school } from "@/lib/content/school";
import type { AdminSession } from "@/lib/auth/guards";
import { AdminNav } from "./admin-nav";

export function AdminShell({
  session,
  children,
}: {
  session: AdminSession;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-brand-soft">
      <div className="lg:flex">
        <aside className="bg-gradient-to-b from-brand-deep to-[#0e2942] text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:border-r lg:border-white/10">
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
            <Image
              src="/images/branding/school-logo.jpg"
              alt=""
              width={38}
              height={38}
              className="h-9 w-9 rounded-full bg-white object-contain"
            />
            <div className="leading-tight">
              <p className="text-sm font-bold">Admin CMS</p>
              <p className="text-[0.65rem] text-slate-300">{school.shortName} Schools</p>
            </div>
          </div>
          <div className="px-3 py-5">
            <AdminNav role={session.role} />
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="glass-panel sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 rounded-none border-x-0 border-t-0 px-5 py-4 sm:px-8">
            <div>
              <p className="text-sm font-semibold text-brand-deep">
                {session.displayName}
              </p>
              <p className="text-xs text-slate-500">
                {session.email} · {session.role.replace("_", " ")}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/" className="text-sm font-medium text-brand-navy hover:underline">
                View website
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg border border-brand-line px-3 py-2 text-sm font-medium text-brand-navy hover:bg-brand-soft"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign out
                </button>
              </form>
            </div>
          </header>
          <main id="main-content" className="container-site py-8 lg:py-10">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
