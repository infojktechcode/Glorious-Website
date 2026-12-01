"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { saveEvent, saveNews } from "@/features/content/actions";
import { FeedbackAlert, useFeedback } from "@/components/admin/feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { slugify } from "@/lib/validations/common";
import type { ContentStatus } from "@/types/database";

export type EditorInitial =
  | {
      kind: "news";
      id?: string;
      title: string;
      slug: string;
      excerpt: string;
      body: string;
      status: ContentStatus;
    }
  | {
      kind: "event";
      id?: string;
      title: string;
      slug: string;
      description: string;
      eventDate: string;
      status: ContentStatus;
    };

export function ContentEditor({ initial }: { initial: EditorInitial }) {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [title, setTitle] = useState(initial.title);
  const [slug, setSlug] = useState(initial.slug);
  const [status, setStatus] = useState<ContentStatus>(initial.status);
  const [excerpt, setExcerpt] = useState(initial.kind === "news" ? initial.excerpt : "");
  const [body, setBody] = useState(initial.kind === "news" ? initial.body : "");
  const [description, setDescription] = useState(
    initial.kind === "event" ? initial.description : "",
  );
  const [eventDate, setEventDate] = useState(
    initial.kind === "event" ? initial.eventDate : "",
  );
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setPending(true);
    try {
      const result =
        initial.kind === "news"
          ? await saveNews({
              id: initial.id,
              title,
              slug,
              excerpt,
              body,
              status,
            })
          : await saveEvent({
              id: initial.id,
              title,
              slug,
              description,
              eventDate,
              status,
            });
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-3xl space-y-5">
      <FeedbackAlert feedback={feedback} />

      <div className="space-y-1.5">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={title}
          maxLength={200}
          onChange={(event) => {
            setTitle(event.target.value);
            if (!initial.id) setSlug(slugify(event.target.value));
          }}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="slug">URL slug</Label>
        <Input
          id="slug"
          value={slug}
          maxLength={120}
          onChange={(event) => setSlug(event.target.value)}
          required
        />
      </div>

      {initial.kind === "news" ? (
        <>
          <div className="space-y-1.5">
            <Label htmlFor="excerpt">Excerpt</Label>
            <Textarea
              id="excerpt"
              value={excerpt}
              maxLength={300}
              rows={3}
              onChange={(event) => setExcerpt(event.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="body">Body (plain text, blank line between paragraphs)</Label>
            <Textarea
              id="body"
              value={body}
              maxLength={20000}
              rows={12}
              onChange={(event) => setBody(event.target.value)}
              required
            />
          </div>
        </>
      ) : (
        <>
          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              maxLength={2000}
              rows={5}
              onChange={(event) => setDescription(event.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="eventDate">Event date (optional)</Label>
            <Input
              id="eventDate"
              type="date"
              value={eventDate}
              onChange={(event) => setEventDate(event.target.value)}
            />
          </div>
        </>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="status">Status</Label>
        <select
          id="status"
          value={status}
          onChange={(event) => setStatus(event.target.value as ContentStatus)}
          className="h-11 w-full rounded-lg border border-brand-line bg-white px-3 text-sm"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>

      <Button type="submit" variant="green" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}
