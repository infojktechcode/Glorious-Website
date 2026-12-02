"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { FeedbackAlert, useFeedback } from "@/components/admin/feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  saveAcademicLevelDetail,
  saveAcademicProgramme,
  uploadAcademicImage,
} from "@/features/content/actions";

export interface LevelRecord {
  id: string;
  slug: string;
  name: string;
  gradesLabel: string;
  description: string;
  objectives: string[];
  activities: string[];
  approach: string;
  learningAreas: string[];
  officialReference: string;
  reviewDate: string;
  imagePath: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface ProgrammeRecord {
  slug: "computer-studies" | "german-language";
  title: string;
  description: string;
  objectives: string[];
  activities: string[];
  approach: string;
  officialStatus: string;
  imagePath: string;
  sortOrder: number;
  isPublished: boolean;
}

const fieldClass =
  "h-11 w-full rounded-lg border border-brand-line bg-white px-3 text-sm focus:border-brand-navy focus:outline-none";

function TextListField({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Textarea id={id} rows={4} value={value} onChange={(event) => onChange(event.target.value)} />
      {hint ? <p className="text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}

function ImageUploader({ onUploaded, id }: { onUploaded: (path: string) => void; id: string }) {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [pending, setPending] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Deliberately not a <form>: this control sits inside the larger editor form
  // and nested forms are invalid HTML (browsers close the outer form early).
  async function run() {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setFeedback({ tone: "error", message: "Choose an image first." });
      return;
    }
    setFeedback(null);
    setPending(true);
    const form = new FormData();
    form.set("file", file);
    try {
      const result = await uploadAcademicImage(form);
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) {
        onUploaded(result.path);
        router.refresh();
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-3 rounded-lg border border-brand-line p-4">
      <FeedbackAlert feedback={feedback} />
      <Label htmlFor={id}>Upload programme image</Label>
      <Input ref={fileRef} id={id} type="file" accept="image/jpeg,image/png,image/webp" />
      {pending ? (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-brand-line" role="progressbar" aria-label="Uploading image">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-brand-green" />
        </div>
      ) : null}
      <Button type="button" size="sm" variant="outline" disabled={pending} onClick={run}>
        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
        {pending ? "Uploading…" : "Upload image"}
      </Button>
      <p className="text-xs text-slate-500">JPEG, PNG or WebP, up to 5 MB. Use an approved school photograph.</p>
    </div>
  );
}

export function LevelEditor({ level }: { level: LevelRecord }) {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [form, setForm] = useState({
    name: level.name,
    gradesLabel: level.gradesLabel,
    description: level.description,
    objectives: level.objectives.join("\n"),
    activities: level.activities.join("\n"),
    approach: level.approach,
    learningAreas: level.learningAreas.join("\n"),
    officialReference: level.officialReference,
    reviewDate: level.reviewDate,
    imagePath: level.imagePath,
    sortOrder: level.sortOrder,
    isPublished: level.isPublished,
  });
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setPending(true);
    try {
      const result = await saveAcademicLevelDetail({ id: level.id, ...form });
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <details className="surface-card p-5">
      <summary className="cursor-pointer font-semibold text-brand-deep">
        {level.name} · {level.gradesLabel || level.slug}
      </summary>
      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
        <FeedbackAlert feedback={feedback} />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor={`name-${level.id}`}>Programme name</Label>
            <Input id={`name-${level.id}`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`grades-${level.id}`}>Grades label</Label>
            <Input id={`grades-${level.id}`} value={form.gradesLabel} onChange={(e) => setForm({ ...form, gradesLabel: e.target.value })} />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`desc-${level.id}`}>Overview</Label>
          <Textarea id={`desc-${level.id}`} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <TextListField id={`obj-${level.id}`} label="Learning objectives (one per line)" value={form.objectives} onChange={(v) => setForm({ ...form, objectives: v })} />
        <div className="space-y-1.5">
          <Label htmlFor={`approach-${level.id}`}>Learning approach</Label>
          <Textarea id={`approach-${level.id}`} rows={3} value={form.approach} onChange={(e) => setForm({ ...form, approach: e.target.value })} />
        </div>
        <TextListField id={`act-${level.id}`} label="Age-appropriate activities (one per line)" value={form.activities} onChange={(v) => setForm({ ...form, activities: v })} />
        <TextListField id={`areas-${level.id}`} label="Learning-area notes (one per line)" value={form.learningAreas} onChange={(v) => setForm({ ...form, learningAreas: v })} hint="KICD learning-area lists are managed in code; use this for school-editable notes." />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor={`ref-${level.id}`}>Official reference</Label>
            <Input id={`ref-${level.id}`} value={form.officialReference} onChange={(e) => setForm({ ...form, officialReference: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`review-${level.id}`}>Curriculum review date</Label>
            <Input id={`review-${level.id}`} type="date" value={form.reviewDate} onChange={(e) => setForm({ ...form, reviewDate: e.target.value })} />
          </div>
        </div>
        <ImageUploader id={`image-upload-${level.id}`} onUploaded={(path) => setForm({ ...form, imagePath: path })} />
        <div className="space-y-1.5">
          <Label htmlFor={`image-${level.id}`}>Approved image path</Label>
          <Input id={`image-${level.id}`} className={fieldClass} value={form.imagePath} onChange={(e) => setForm({ ...form, imagePath: e.target.value })} placeholder="academics/…" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor={`sort-${level.id}`}>Sort order</Label>
            <Input id={`sort-${level.id}`} type="number" min={0} max={999} value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
          </div>
          <label className="flex items-center gap-2 self-end pb-2 text-sm font-medium">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="h-4 w-4 accent-brand-green" />
            Published
          </label>
        </div>
        <Button type="submit" variant="green" size="sm" disabled={pending}>
          {pending ? "Saving…" : "Save level"}
        </Button>
      </form>
    </details>
  );
}

export function ProgrammeEditor({ programme }: { programme: ProgrammeRecord }) {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [form, setForm] = useState({
    title: programme.title,
    description: programme.description,
    objectives: programme.objectives.join("\n"),
    activities: programme.activities.join("\n"),
    approach: programme.approach,
    officialStatus: programme.officialStatus,
    imagePath: programme.imagePath,
    sortOrder: programme.sortOrder,
    isPublished: programme.isPublished,
  });
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setPending(true);
    try {
      const result = await saveAcademicProgramme({ slug: programme.slug, ...form });
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <details className="surface-card p-5" open>
      <summary className="cursor-pointer font-semibold text-brand-deep">{programme.title}</summary>
      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
        <FeedbackAlert feedback={feedback} />
        <div className="space-y-1.5">
          <Label htmlFor={`ptitle-${programme.slug}`}>Title</Label>
          <Input id={`ptitle-${programme.slug}`} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`pdesc-${programme.slug}`}>Overview</Label>
          <Textarea id={`pdesc-${programme.slug}`} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <TextListField id={`pobj-${programme.slug}`} label="Learning objectives (one per line)" value={form.objectives} onChange={(v) => setForm({ ...form, objectives: v })} />
        <div className="space-y-1.5">
          <Label htmlFor={`papproach-${programme.slug}`}>Learning approach</Label>
          <Textarea id={`papproach-${programme.slug}`} rows={3} value={form.approach} onChange={(e) => setForm({ ...form, approach: e.target.value })} />
        </div>
        <TextListField id={`pact-${programme.slug}`} label="Age-appropriate activities (one per line)" value={form.activities} onChange={(v) => setForm({ ...form, activities: v })} />
        <div className="space-y-1.5">
          <Label htmlFor={`pstatus-${programme.slug}`}>Official-status note</Label>
          <Textarea id={`pstatus-${programme.slug}`} rows={3} value={form.officialStatus} onChange={(e) => setForm({ ...form, officialStatus: e.target.value })} />
        </div>
        <ImageUploader id={`image-upload-${programme.slug}`} onUploaded={(path) => setForm({ ...form, imagePath: path })} />
        <div className="space-y-1.5">
          <Label htmlFor={`pimage-${programme.slug}`}>Approved image path</Label>
          <Input id={`pimage-${programme.slug}`} value={form.imagePath} onChange={(e) => setForm({ ...form, imagePath: e.target.value })} placeholder="academics/…" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor={`psort-${programme.slug}`}>Sort order</Label>
            <Input id={`psort-${programme.slug}`} type="number" min={0} max={999} value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
          </div>
          <label className="flex items-center gap-2 self-end pb-2 text-sm font-medium">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="h-4 w-4 accent-brand-green" />
            Published
          </label>
        </div>
        <Button type="submit" variant="green" size="sm" disabled={pending}>
          {pending ? "Saving…" : "Save programme"}
        </Button>
      </form>
    </details>
  );
}
