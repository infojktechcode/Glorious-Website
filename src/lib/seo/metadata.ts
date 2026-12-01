import type { Metadata } from "next";
import { school } from "@/lib/content/school";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
}

/** Single source for per-route SEO metadata. No fabricated ratings/reviews. */
export function createMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title: `${title} | ${school.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_KE",
      siteName: school.name,
      title: `${title} | ${school.name}`,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${school.name}`,
      description,
    },
  };
}
