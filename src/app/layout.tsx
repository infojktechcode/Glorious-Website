import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { BootLoader } from "@/components/shared/boot-loader";
import { school } from "@/lib/content/school";
import { siteUrl } from "@/lib/seo/metadata";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${school.name} — ${school.tagline}`,
    template: `%s | ${school.name}`,
  },
  description: `${school.name} in ${school.location}. ${school.levels.join(", ")}. ${school.admissions}.`,
  applicationName: school.name,
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: school.name,
    title: `${school.name} — ${school.tagline}`,
    description: `${school.name} in ${school.location}. ${school.admissions}.`,
    url: siteUrl,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicons/favicon.ico",
    apple: "/favicons/favicon-64.png",
  },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#124B83" }],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-KE" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-brand-soft">
        <BootLoader />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-navy focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
