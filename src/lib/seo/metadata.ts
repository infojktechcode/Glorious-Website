import type { Metadata } from "next";
import { school } from "@/lib/content/school";

/** Production domain used for absolute social-image URLs. */
const productionSiteUrl = "https://glorious-website-ashen.vercel.app";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? productionSiteUrl
).replace(/\/$/, "");

/**
 * Single place to swap the share image. Replace `path`, `width`, `height` and
 * `alt` with an approved campus photo when one is supplied.
 */
export const shareImage = {
  path: "/images/branding/school-logo.jpg",
  width: 1024,
  height: 1024,
  alt: `${school.name} official logo`,
} as const;

export const shareImageUrl = `${siteUrl}${shareImage.path}`;

/** summary_large_image is only valid for sufficiently wide images. */
export const twitterCard: "summary" | "summary_large_image" =
  shareImage.width >= 1200 && shareImage.width / shareImage.height >= 1.91
    ? "summary_large_image"
    : "summary";

const socialImage = {
  url: shareImageUrl,
  width: shareImage.width,
  height: shareImage.height,
  alt: shareImage.alt,
};

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

/** Single source for per-route SEO metadata. No fabricated ratings/reviews. */
export function createMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_KE",
      siteName: school.name,
      title,
      description,
      url,
      images: [socialImage],
    },
    twitter: {
      card: twitterCard,
      title,
      description,
      images: [{ url: shareImageUrl, alt: shareImage.alt }],
    },
  };
}
