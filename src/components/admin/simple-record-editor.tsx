"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FeedbackAlert, useFeedback } from "@/components/admin/feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveAcademicLevel, saveFacility } from "@/features/content/actions";

type IconKey = "tv" | "cctv" | "health" | "counselling";

export type SimpleRecordInitial =
  | {
      kind: "facility";
      id: string;
      title: string;
      description: string;
      iconKey: IconKey;
      sortOrder: number;
      isPublished: boolean;
    }
  | {
      kind: "level";
      id: string;
      name: string;
      description: string;
      sortOrder: number;
      isPublished: boolean;
    };

export function SimpleRecordEditor({ initial }: { initial: SimpleRecordInitial }) {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [title, setTitle] = useState(
    initial.kind === "facility" ? initial.title : initial.name,
  );
  const [description, setDescription] = useState(initial.description);
  const [iconKey, setIconKey] = useState<IconKey>(
    initial.kind === "facility" ? initial.iconKey : "tv",
  );
  const [sortOrder, setSortOrder] = useState(initial.sortOrder);
  const [isPublished, setIsPublished] = useState(initial.isPublished);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setPending(true);
    try {
      const result =
        initial.kind === "facility"
          ? await saveFacility({
              id: initial.id,
              title,
              description,
              iconKey,
              sortOrder: Number(sortOrder),
              isPublished,
            })
          : await saveAcademicLevel({
              id: initial.id,
              name: title,
              description,
              sortOrder: Number(sortOrder),
              isPublished,
            });
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <FeedbackAlert feedback={feedback} />
      <div className="space-y-1.5">
        <Label htmlFor={`title-${initial.id}`}>
          {initial.kind === "facility" ? "Title" : "Name"}
        </Label>
        <Input
          id={`title-${initial.id}`}
          value={title}
          maxLength={150}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`description-${initial.id}`}>Description</Label>
        <Textarea
          id={`description-${initial.id}`}
          value={description}
          maxLength={initial.kind === "facility" ? 1000 : 2000}
          rows={4}
          onChange={(event) => setDescription(event.target.value)}
          required
        />
      </div>
      {initial.kind === "facility" ? (
        <div className="space-y-1.5">
          <Label htmlFor={`icon-${initial.id}`}>Icon</Label>
          <select
            id={`icon-${initial.id}`}
            value={iconKey}
            onChange={(event) => setIconKey(event.target.value as IconKey)}
            className="h-11 w-full rounded-lg border border-brand-line bg-white px-3 text-sm"
          >
            <option value="tv">TV learning centre</option>
            <option value="cctv">CCTV</option>
            <option value="health">Health</option>
            <option value="counselling">Counselling</option>
          </select>
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`sort-${initial.id}`}>Sort order</Label>
          <Input
            id={`sort-${initial.id}`}
            type="number"
            min={0}
            max={999}
            value={sortOrder}
            onChange={(event) => setSortOrder(Number(event.target.value))}
          />
        </div>
        <label className="flex items-center gap-2 self-end pb-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(event) => setIsPublished(event.target.checked)}
            className="h-4 w-4 accent-brand-green"
          />
          Published
        </label>
      </div>
      <Button type="submit" variant="green" size="sm" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}
