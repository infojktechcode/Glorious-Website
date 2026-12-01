import { beforeEach, describe, expect, it, vi } from "vitest";

const { from, getPublicUrl } = vi.hoisted(() => ({
  from: vi.fn(),
  getPublicUrl: vi.fn(),
}));

vi.mock("@/lib/supabase/config", () => ({
  isSupabaseConfigured: () => true,
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({
    from,
    storage: { from: () => ({ getPublicUrl }) },
  }),
}));

function queryChain(result: { data: unknown[] | null; error: unknown }) {
  const chain: Record<string, unknown> = {};
  chain.select = vi.fn(() => chain);
  chain.eq = vi.fn(() => chain);
  chain.order = vi.fn(async () => result);
  return chain;
}

describe("public gallery query", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getPublicUrl.mockImplementation((path: string) => ({
      data: { publicUrl: `https://example.supabase.co/storage/v1/object/public/${path}` },
    }));
  });

  it("returns only published images in active categories and skips unsafe paths", async () => {
    from.mockImplementation((table: string) => {
      if (table === "gallery_categories") {
        return queryChain({
          data: [{ id: "cat-1", slug: "school-buildings-and-compound" }],
          error: null,
        });
      }
      return queryChain({
        data: [
          {
            id: "img-1",
            category_id: "cat-1",
            storage_path: "campus/12345678-1234-4234-8234-123456789012.jpg",
            alt_text: "School buildings and compound",
            caption: null,
            sort_order: 1,
          },
          {
            id: "img-2",
            category_id: "cat-1",
            storage_path: "../unpublished-secret.jpg",
            alt_text: "Unsafe path",
            caption: null,
            sort_order: 2,
          },
        ],
        error: null,
      });
    });

    const { getPublishedGalleryImages } = await import("@/features/gallery/queries");
    const images = await getPublishedGalleryImages();

    expect(images).toHaveLength(1);
    expect(images[0]?.categorySlug).toBe("school-buildings-and-compound");
    expect(images[0]?.altText).toBe("School buildings and compound");
  });

  it("returns an empty list when the query fails", async () => {
    from.mockImplementation(() => queryChain({ data: null, error: new Error("denied") }));
    const { getPublishedGalleryImages } = await import("@/features/gallery/queries");
    expect(await getPublishedGalleryImages()).toEqual([]);
  });
});
