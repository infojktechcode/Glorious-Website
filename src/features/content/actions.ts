"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin, requireSuperAdmin } from "@/lib/auth/guards";
import { canManageUsers } from "@/lib/auth/roles";
import { assertSameOrigin } from "@/lib/security/request";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  academicLevelDetailSchema,
  academicLevelSchema,
  academicProgrammeSchema,
  enquiryStatusSchema,
  eventSchema,
  facilitySchema,
  imageFileSchema,
  newsSchema,
  settingsSchema,
  type EventInput,
  type NewsInput,
} from "@/lib/validations/content";
import { safeImageFilename } from "@/lib/validations/common";

export type ActionResult = { ok: true; message: string } | { ok: false; message: string };

const uuid = z.uuid();
const email = z.email();

function failure(message: string): ActionResult {
  return { ok: false, message };
}

async function revalidatePublic(): Promise<void> {
  const paths = [
    "/",
    "/news",
    "/gallery",
    "/academics",
    "/academics/playgroup",
    "/academics/pre-primary",
    "/academics/lower-primary",
    "/academics/upper-primary",
    "/academics/junior-school",
    "/academics/computer-studies",
    "/academics/german-language",
    "/facilities",
    "/sitemap.xml",
  ];
  for (const path of paths) {
    revalidatePath(path);
  }
}

export async function saveNews(input: {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  status: "draft" | "published";
}): Promise<ActionResult> {
  await assertSameOrigin();
  const session = await requireAdmin();
  const parsed = newsSchema.safeParse(input);
  if (!parsed.success) return failure("Check the news fields and try again.");

  if (input.id && !uuid.safeParse(input.id).success) return failure("Invalid news ID.");
  const supabase = await createClient();
  const now = new Date().toISOString();
  const values: NewsInput = parsed.data;

  let publishedAt: string | null = values.status === "published" ? now : null;
  if (input.id) {
    const { data: existing } = await supabase
      .from("news_posts")
      .select("published_at")
      .eq("id", input.id)
      .maybeSingle();
    if (existing?.published_at && values.status === "published") {
      publishedAt = existing.published_at;
    }
  }

  const row = {
    title: values.title,
    slug: values.slug,
    excerpt: values.excerpt,
    body: values.body,
    status: values.status,
    published_at: publishedAt,
    updated_at: now,
  };

  const { error } = input.id
    ? await supabase.from("news_posts").update(row).eq("id", input.id)
    : await supabase.from("news_posts").insert({
        ...row,
        created_by: session.userId,
      });

  if (error) return failure("The news item could not be saved.");
  await revalidatePublic();
  return { ok: true, message: values.status === "published" ? "News published." : "Draft saved." };
}

export async function deleteNews(id: string): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();
  if (!uuid.safeParse(id).success) return failure("Invalid news ID.");
  const supabase = await createClient();
  const { error } = await supabase.from("news_posts").delete().eq("id", id);
  if (error) return failure("The news item could not be deleted.");
  await revalidatePublic();
  return { ok: true, message: "News item deleted." };
}

export async function saveEvent(input: {
  id?: string;
  title: string;
  slug: string;
  description: string;
  eventDate: string;
  status: "draft" | "published";
}): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();
  const parsed = eventSchema.safeParse(input);
  if (!parsed.success) return failure("Check the event fields and try again.");
  if (input.id && !uuid.safeParse(input.id).success) return failure("Invalid event ID.");

  const values: EventInput = parsed.data;
  const supabase = await createClient();
  const row = {
    title: values.title,
    slug: values.slug,
    description: values.description,
    event_date: values.eventDate === "" ? null : values.eventDate,
    status: values.status,
    updated_at: new Date().toISOString(),
  };

  const { error } = input.id
    ? await supabase.from("events").update(row).eq("id", input.id)
    : await supabase.from("events").insert(row);

  if (error) return failure("The event could not be saved.");
  await revalidatePublic();
  return { ok: true, message: "Event saved." };
}

export async function deleteEvent(id: string): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();
  if (!uuid.safeParse(id).success) return failure("Invalid event ID.");
  const supabase = await createClient();
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) return failure("The event could not be deleted.");
  await revalidatePublic();
  return { ok: true, message: "Event deleted." };
}

export async function saveFacility(input: {
  id: string;
  title: string;
  description: string;
  iconKey: "tv" | "cctv" | "health" | "counselling";
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();
  if (!uuid.safeParse(input.id).success) return failure("Invalid facility ID.");
  const parsed = facilitySchema.safeParse(input);
  if (!parsed.success) return failure("Check the facility fields and try again.");

  const supabase = await createClient();
  const { error } = await supabase
    .from("facilities")
    .update({
      title: parsed.data.title,
      description: parsed.data.description,
      icon_key: parsed.data.iconKey,
      sort_order: parsed.data.sortOrder,
      is_published: parsed.data.isPublished,
    })
    .eq("id", input.id);

  if (error) return failure("The facility could not be saved.");
  await revalidatePublic();
  return { ok: true, message: "Facility saved." };
}

export async function saveAcademicLevel(input: {
  id: string;
  name: string;
  description: string;
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();
  if (!uuid.safeParse(input.id).success) return failure("Invalid level ID.");
  const parsed = academicLevelSchema.safeParse(input);
  if (!parsed.success) return failure("Check the level fields and try again.");

  const supabase = await createClient();
  const { error } = await supabase
    .from("academic_levels")
    .update({
      name: parsed.data.name,
      description: parsed.data.description,
      sort_order: parsed.data.sortOrder,
      is_published: parsed.data.isPublished,
      updated_at: new Date().toISOString(),
    })
    .eq("id", input.id);

  if (error) return failure("The level could not be saved.");
  await revalidatePublic();
  return { ok: true, message: "Academic level saved." };
}

export async function saveSetting(input: { key: string; value: unknown }): Promise<ActionResult> {
  await assertSameOrigin();
  const session = await requireSuperAdmin();
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) return failure("Invalid setting.");

  const supabase = await createClient();
  const { error } = await supabase
    .from("site_settings")
    .update({
      value: parsed.data.value,
      updated_by: session.userId,
      updated_at: new Date().toISOString(),
    })
    .eq("key", parsed.data.key);

  if (error) return failure("The setting could not be saved.");
  await revalidatePublic();
  return { ok: true, message: "Setting saved." };
}

export async function updateEnquiryStatus(id: string, status: string): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();
  if (!uuid.safeParse(id).success) return failure("Invalid enquiry ID.");
  const parsed = enquiryStatusSchema.safeParse(status);
  if (!parsed.success) return failure("Invalid status.");

  const supabase = await createClient();
  const { error } = await supabase
    .from("admissions_enquiries")
    .update({ status: parsed.data, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) return failure("The status could not be updated.");
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  return { ok: true, message: "Status updated." };
}

export async function inviteAdminUser(input: {
  email: string;
  displayName: string;
  role: "super_admin" | "content_admin";
}): Promise<ActionResult> {
  await assertSameOrigin();
  const session = await requireSuperAdmin();
  if (!canManageUsers(session.role)) return failure("Not authorized.");

  const parsed = z
    .object({
      email,
      displayName: z.string().trim().min(2).max(120),
      role: z.enum(["super_admin", "content_admin"]),
    })
    .safeParse(input);
  if (!parsed.success) return failure("Check the admin details and try again.");

  const admin = createAdminClient();
  const invited = await admin.auth.admin.inviteUserByEmail(parsed.data.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/admin/login`,
  });
  if (invited.error) {
    return failure("The invitation could not be sent. Check the email address.");
  }
  if (!invited.data.user) return failure("The invitation could not be created.");

  const { error } = await admin
    .from("admin_profiles")
    .upsert(
      {
        id: invited.data.user.id,
        display_name: parsed.data.displayName,
        role: parsed.data.role,
      },
      { onConflict: "id" },
    );

  if (error) return failure("The user was invited but the profile could not be set.");
  return { ok: true, message: "Invitation sent and role assigned." };
}

export async function saveAcademicLevelDetail(input: {
  id: string;
  name: string;
  gradesLabel: string;
  description: string;
  objectives: string;
  activities: string;
  approach: string;
  learningAreas: string;
  officialReference: string;
  reviewDate: string;
  imagePath: string;
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();

  const parsed = academicLevelDetailSchema.safeParse(input);
  if (!parsed.success) return failure("Check the academic level fields and try again.");

  const supabase = await createClient();
  const { error } = await supabase
    .from("academic_levels")
    .update({
      name: parsed.data.name,
      grades_label: parsed.data.gradesLabel,
      description: parsed.data.description,
      objectives: parsed.data.objectives,
      activities: parsed.data.activities,
      learning_approach: parsed.data.approach,
      learning_areas: parsed.data.learningAreas,
      official_reference: parsed.data.officialReference,
      curriculum_review_date: parsed.data.reviewDate === "" ? null : parsed.data.reviewDate,
      image_path: parsed.data.imagePath === "" ? null : parsed.data.imagePath,
      sort_order: parsed.data.sortOrder,
      is_published: parsed.data.isPublished,
      updated_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.id);

  if (error) return failure("The academic level could not be saved.");
  await revalidatePublic();
  return { ok: true, message: "Academic level saved." };
}

export async function saveAcademicProgramme(input: {
  slug: "computer-studies" | "german-language";
  title: string;
  description: string;
  objectives: string;
  activities: string;
  approach: string;
  officialStatus: string;
  imagePath: string;
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();

  const parsed = academicProgrammeSchema.safeParse(input);
  if (!parsed.success) return failure("Check the programme fields and try again.");

  const supabase = await createClient();
  const { error } = await supabase
    .from("academic_programmes")
    .update({
      title: parsed.data.title,
      description: parsed.data.description,
      objectives: parsed.data.objectives,
      activities: parsed.data.activities,
      approach: parsed.data.approach,
      official_status: parsed.data.officialStatus,
      image_path: parsed.data.imagePath === "" ? null : parsed.data.imagePath,
      sort_order: parsed.data.sortOrder,
      is_published: parsed.data.isPublished,
    })
    .eq("slug", parsed.data.slug);

  if (error) return failure("The programme could not be saved.");
  await revalidatePublic();
  return { ok: true, message: "Programme saved." };
}

export type UploadResult =
  | { ok: true; path: string; message: string }
  | { ok: false; message: string };

export async function uploadAcademicImage(formData: FormData): Promise<UploadResult> {
  await assertSameOrigin();
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, message: "Choose an image to upload." };
  }
  const fileCheck = imageFileSchema.safeParse({ mimeType: file.type, size: file.size });
  if (!fileCheck.success) {
    return { ok: false, message: "Use a JPEG, PNG or WebP image of 5 MB or less." };
  }

  const path = `academics/${safeImageFilename(fileCheck.data.mimeType)}`;
  const supabase = await createClient();
  const { error } = await supabase.storage
    .from("school-media")
    .upload(path, await file.arrayBuffer(), {
      contentType: fileCheck.data.mimeType,
      upsert: false,
    });

  if (error) return { ok: false, message: "The image could not be uploaded." };
  await revalidatePublic();
  return { ok: true, path, message: "Image uploaded. Save the record to publish it." };
}
