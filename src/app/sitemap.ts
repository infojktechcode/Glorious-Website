import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/features/news/queries";
import { siteUrl } from "@/lib/seo/metadata";

export const revalidate = 3600;

const staticPaths = [
  "/",
  "/about",
  "/academics",
  "/academics/playgroup",
  "/academics/pre-primary",
  "/academics/lower-primary",
  "/academics/upper-primary",
  "/academics/junior-school",
  "/academics/computer-studies",
  "/academics/german-language",
  "/admissions",
  "/facilities",
  "/school-life",
  "/school-meals",
  "/news",
  "/gallery",
  "/contact",
  "/privacy",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const staticEntries = staticPaths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "/" ? 1 : 0.7,
  }));

  const posts = await getPublishedPosts();
  const postEntries = posts.map((post) => ({
    url: `${siteUrl}/news/${post.slug}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
