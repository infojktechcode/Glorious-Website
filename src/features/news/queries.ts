import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isSafeStoragePath, slug as slugSchema } from "@/lib/validations/common";
import type { Database } from "@/types/database";

type NewsRow = Database["public"]["Tables"]["news_posts"]["Row"];

export interface PublicPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  publishedAt: string | null;
  imageUrl: string | null;
}

function toPublicPost(row: NewsRow): PublicPost {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let imageUrl: string | null = null;
  if (row.cover_image_path && isSafeStoragePath(row.cover_image_path) && supabaseUrl) {
    imageUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/school-media/${row.cover_image_path}`;
  }
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    body: row.body,
    publishedAt: row.published_at,
    imageUrl,
  };
}

export async function getPublishedPosts(): Promise<PublicPost[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("news_posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error || !data) return [];
  return data.map(toPublicPost);
}

export async function getPublishedPostBySlug(slug: string): Promise<PublicPost | null> {
  if (!slugSchema.safeParse(slug).success || !isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("news_posts")
    .select("*")
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return null;
  return toPublicPost(data);
}
