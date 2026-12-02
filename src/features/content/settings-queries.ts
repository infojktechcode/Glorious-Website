import { cache } from "react";
import { unstable_cache } from "next/cache";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";

export interface PublicSettings {
  phones: string[];
  email: string;
  location: string;
  motto: string;
  slogan: string;
  announcement: string;
  welcomeLead: string;
  welcomeSub: string;
  tagline: string;
  admissions: string;
  admissionsCta: string;
  enrichment: {
    title: string;
    description: string;
  };
}

const defaults: PublicSettings = {
  phones: ["0708255641", "0798313906"],
  email: "gloriousgroupofschool001@gmail.com",
  location: "Sixers, Kitengela, Kajiado County, Kenya",
  motto: "Education is the key for a better tomorrow.",
  slogan: "Excellence in Learning. Success for Life.",
  announcement: "Admissions Ongoing. Enquire Today.",
  welcomeLead: "Give Your Child a Brighter Tomorrow.",
  welcomeSub: "Your Child's Future Starts Here!",
  tagline: "Nurturing Bright Minds, Building Confident Futures.",
  admissions: "Admissions Ongoing",
  admissionsCta: "Enquire Today",
  enrichment: {
    title: "Computer & German Lessons",
    description:
      "Computer lessons and German lessons are offered to all learners from Grade 1 to Grade 9, giving every child access to digital skills and an additional language.",
  },
};

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string => typeof item === "string" && item.trim().length > 0,
    );
  }
  return [];
}

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim().length > 0 ? value : fallback;
}

/**
 * Public settings use the anon, cookie-free client and a tagged cache.
 * No administrator data is read here; RLS still filters published rows.
 */
const fetchCachedSettings = unstable_cache(
  async (): Promise<PublicSettings> => {
    if (!isSupabaseConfigured()) return defaults;

    try {
      const supabase = createPublicClient();
      const { data, error } = await supabase
        .from("site_settings")
        .select("key, value")
        .in("key", [
          "contact_phones",
          "contact_email",
          "school_location",
          "school_motto",
          "school_slogan",
          "announcement",
          "welcome_lead",
          "welcome_sub",
          "tagline",
          "admissions",
          "admissions_cta",
          "enrichment_title",
          "enrichment_description",
        ]);

      if (error || !data) return defaults;

      const values = Object.fromEntries(data.map((row) => [row.key, row.value]));
      return {
        phones: asStringArray(values.contact_phones),
        email: asString(values.contact_email, defaults.email),
        location: asString(values.school_location, defaults.location),
        motto: asString(values.school_motto, defaults.motto),
        slogan: asString(values.school_slogan, defaults.slogan),
        announcement: asString(values.announcement, defaults.announcement),
        welcomeLead: asString(values.welcome_lead, defaults.welcomeLead),
        welcomeSub: asString(values.welcome_sub, defaults.welcomeSub),
        tagline: asString(values.tagline, defaults.tagline),
        admissions: asString(values.admissions, defaults.admissions),
        admissionsCta: asString(values.admissions_cta, defaults.admissionsCta),
        enrichment: {
          title: asString(values.enrichment_title, defaults.enrichment.title),
          description: asString(
            values.enrichment_description,
            defaults.enrichment.description,
          ),
        },
      };
    } catch {
      return defaults;
    }
  },
  ["public-site-settings"],
  { tags: ["site-settings"], revalidate: 300 },
);

/** React `cache` deduplicates layout and page calls within one render. */
export const getPublicSettings = cache(async (): Promise<PublicSettings> => {
  if (process.env.NODE_ENV === "test") return defaults;
  return fetchCachedSettings();
});
