import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Newspaper } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { EmptyState } from "@/components/shared/empty-state";
import { getPublishedPosts } from "@/features/news/queries";
import { createMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

export const metadata: Metadata = createMetadata({
  title: "News",
  description: "Published news and announcements from Glorious Group of Schools.",
  path: "/news",
});

function formatDate(value: string | null): string {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" });
}

export default async function NewsPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <PageHero
        eyebrow="News"
        title="News and announcements"
        description="Updates published by the school. Drafts are not shown to visitors."
        crumbs={[{ href: "/", label: "Home" }, { label: "News" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-site">
          {posts.length === 0 ? (
            <EmptyState
              icon={Newspaper}
              title="No news published yet"
              description="Published news and announcements will appear here. Please check back soon."
            />
          ) : (
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <li key={post.id}>
                  <Link
                    href={`/news/${post.slug}`}
                    className="surface-card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift"
                  >
                    {post.imageUrl ? (
                      <Image
                        src={post.imageUrl}
                        alt=""
                        width={800}
                        height={450}
                        className="aspect-[16/9] w-full object-cover"
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                    ) : null}
                    <div className="flex flex-1 flex-col p-5">
                      {post.publishedAt ? (
                        <p className="text-xs font-medium text-slate-500">
                          {formatDate(post.publishedAt)}
                        </p>
                      ) : null}
                      <h2 className="mt-2 text-lg font-semibold text-brand-deep">
                        {post.title}
                      </h2>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                        {post.excerpt}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-navy">
                        Read more <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
