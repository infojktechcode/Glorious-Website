"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { FeedbackAlert, useFeedback } from "@/components/admin/feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  deleteGalleryImage,
  updateGalleryImage,
  uploadGalleryImage,
} from "@/features/gallery/actions";
export interface AdminGalleryCategory {
  id: string;
  name: string;
  slug: string;
}

export interface AdminGalleryImage {
  id: string;
  categoryId: string;
  storagePath: string;
  altText: string;
  caption: string | null;
  sortOrder: number;
  isPublished: boolean;
  thumbnailUrl: string;
}

export function MediaUploader({
  categories,
}: {
  categories: AdminGalleryCategory[];
}) {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setPending(true);
    const form = new FormData(event.currentTarget);
    try {
      const result = await uploadGalleryImage(form);
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) {
        event.currentTarget.reset();
        router.refresh();
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="surface-card space-y-4 p-5">
      <FeedbackAlert feedback={feedback} />
      <h2 className="text-lg font-semibold text-brand-deep">Upload an approved photograph</h2>
      <p className="text-sm text-slate-600">
        JPEG, PNG or WebP up to 5 MB. Obtain permission before publishing
        identifiable learners.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="categoryId">Category</Label>
          <select
            id="categoryId"
            name="categoryId"
            required
            className="h-11 w-full rounded-lg border border-brand-line bg-white px-3 text-sm"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="file">Image file</Label>
          <Input id="file" name="file" type="file" accept="image/jpeg,image/png,image/webp" required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="altText">Alt text (required)</Label>
        <Input
          id="altText"
          name="altText"
          required
          minLength={5}
          maxLength={200}
          placeholder="Describe what the photograph shows"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="caption">Caption (optional)</Label>
          <Input id="caption" name="caption" maxLength={300} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="sortOrder">Sort order</Label>
          <Input id="sortOrder" name="sortOrder" type="number" min={0} max={9999} defaultValue={0} />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm font-medium text-brand-deep">
        <input type="checkbox" name="publish" className="h-4 w-4 accent-brand-green" />
        Publish to the public gallery
      </label>

      {pending ? (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-brand-line" role="progressbar" aria-label="Uploading image">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-brand-green" />
        </div>
      ) : null}
      <Button type="submit" variant="green" disabled={pending}>
        {pending ? "Uploading…" : "Upload image"}
      </Button>
    </form>
  );
}

export function GalleryImageRow({ image }: { image: AdminGalleryImage }) {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [altText, setAltText] = useState(image.altText);
  const [caption, setCaption] = useState(image.caption ?? "");
  const [sortOrder, setSortOrder] = useState(image.sortOrder);
  const [isPublished, setIsPublished] = useState(image.isPublished);
  const [pending, setPending] = useState(false);

  async function save() {
    setFeedback(null);
    setPending(true);
    try {
      const result = await updateGalleryImage(image.id, {
        altText,
        caption,
        sortOrder: Number(sortOrder),
        isPublished,
      });
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) router.refresh();
    } finally {
      setPending(false);
    }
  }

  async function remove() {
    setFeedback(null);
    setPending(true);
    try {
      const result = await deleteGalleryImage(image.id);
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <li className="surface-card space-y-4 p-4">
      <div className="flex flex-wrap items-start gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.thumbnailUrl}
          alt={image.altText}
          className="h-24 w-32 rounded-lg border border-brand-line object-cover"
        />
        <p className="min-w-0 flex-1 break-all text-xs text-slate-500">
          {image.storagePath}
        </p>
      </div>
      <FeedbackAlert feedback={feedback} />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`alt-${image.id}`}>Alt text</Label>
          <Input id={`alt-${image.id}`} value={altText} onChange={(e) => setAltText(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`caption-${image.id}`}>Caption</Label>
          <Input id={`caption-${image.id}`} value={caption} onChange={(e) => setCaption(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`sort-${image.id}`}>Sort order</Label>
          <Input
            id={`sort-${image.id}`}
            type="number"
            min={0}
            max={9999}
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
          />
        </div>
        <label className="flex items-center gap-2 self-end pb-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="h-4 w-4 accent-brand-green"
          />
          Published
        </label>
      </div>
      <div className="flex gap-2">
        <Button onClick={save} size="sm" disabled={pending}>Save changes</Button>
        <Button onClick={remove} variant="danger" size="sm" disabled={pending}>
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Remove
        </Button>
      </div>
    </li>
  );
}
