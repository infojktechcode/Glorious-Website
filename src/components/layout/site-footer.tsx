import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav, publicNav, school } from "@/lib/content/school";
import type { PublicSettings } from "@/features/content/settings-queries";
import { toTelHref } from "@/lib/utils";

export function SiteFooter({ settings }: { settings: PublicSettings }) {
  return (
    <footer id="site-footer" className="bg-brand-deep text-slate-200">
      <div className="container-site grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <Image
              src="/images/branding/school-logo.jpg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-full bg-white object-contain"
            />
            <span className="text-base font-bold text-white">{school.name}</span>
          </div>
          <p className="mt-4 font-display text-lg text-white">{settings.motto}</p>
          <p className="mt-2 text-sm text-slate-300">{settings.slogan}</p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Explore
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {publicNav.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="More information">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            More
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="hover:text-white hover:underline" href="/admin/login">
                Staff login
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Get in touch
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
              <span>{settings.location}</span>
            </li>
            {settings.phones.map((phone) => (
              <li key={phone} className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <a href={toTelHref(phone)} className="hover:text-white hover:underline">
                  {phone}
                </a>
              </li>
            ))}
            <li className="flex gap-2.5 break-all">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
              <a
                href={`mailto:${settings.email}`}
                className="hover:text-white hover:underline"
              >
                {settings.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {school.name}. All rights reserved.
          </p>
          <p>{school.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
