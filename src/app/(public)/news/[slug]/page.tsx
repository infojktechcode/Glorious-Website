import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { getPublishedPostBySlug } from "@/features/news/queries";
import { toParagraphs } from "@/lib/utils";
import { createMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/news/${post.slug}`,
  });
}

export default async function NewsPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        eyebrow="News"
        title={post.title}
        description={post.excerpt}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/news", label: "News" },
          { label: post.title },
        ]}
      />

      <article className="section-padding bg-white">
        <div className="container-site max-w-3xl">
          {post.imageUrl ? (
            <Image
              src={post.imageUrl}
              alt=""
              width={1200}
              height={675}
              className="mb-8 aspect-[16/9] w-full rounded-xl border border-brand-line object-cover"
              sizes="(max-width: 1024px) 100vw, 900px"
            />
          ) : null}

          {toParagraphs(post.body).map((paragraph, index) => (
            <p key={index} className="mb-5 leading-[1.8] text-slate-700">
              {paragraph}
            </p>
          ))}

          <Link
            href="/news"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to news
          </Link>
        </div>
      </article>
    </>
  );
}
