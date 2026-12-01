import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammePage } from "@/components/academics/programme-page";
import { getAcademicProgrammes } from "@/features/content/curriculum-queries";
import { createMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const metadata: Metadata = createMetadata({
  title: "German Language",
  description:
    "German lessons for all learners from Grade 1 to Grade 9 at Glorious Group of Schools: vocabulary, greetings, listening and speaking, reading, pronunciation and basic writing.",
  path: "/academics/german-language",
});

export default async function GermanLanguagePage() {
  const programmes = await getAcademicProgrammes();
  const programme = programmes.find((item) => item.slug === "german-language");
  if (!programme) notFound();

  return (
    <ProgrammePage
      programme={programme}
      related={[
        { href: "/academics/computer-studies", label: "Computer Studies" },
        { href: "/academics/lower-primary", label: "Lower Primary · Grades 1–3" },
        { href: "/academics/upper-primary", label: "Upper Primary · Grades 4–6" },
        { href: "/academics/junior-school", label: "Junior School · Grades 7–9" },
      ]}
    />
  );
}
