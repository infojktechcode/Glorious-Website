import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammePage } from "@/components/academics/programme-page";
import { getAcademicProgrammes } from "@/features/content/curriculum-queries";
import { createMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const metadata: Metadata = createMetadata({
  title: "Computer Studies",
  description:
    "Computer lessons for all learners from Grade 1 to Grade 9 at Glorious Group of Schools: digital literacy, computer fundamentals, word processing, presentations and internet safety.",
  path: "/academics/computer-studies",
});

export default async function ComputerStudiesPage() {
  const programmes = await getAcademicProgrammes();
  const programme = programmes.find((item) => item.slug === "computer-studies");
  if (!programme) notFound();

  return (
    <ProgrammePage
      programme={programme}
      related={[
        { href: "/academics/german-language", label: "German Language" },
        { href: "/academics/lower-primary", label: "Lower Primary · Grades 1–3" },
        { href: "/academics/upper-primary", label: "Upper Primary · Grades 4–6" },
        { href: "/academics/junior-school", label: "Junior School · Grades 7–9" },
      ]}
    />
  );
}
