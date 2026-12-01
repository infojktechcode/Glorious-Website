/**
 * Curriculum reference data for Glorious Group of Schools.
 *
 * OFFICIAL content below is limited to what was verified from KICD on
 * 2026-12-01. See docs/curriculum/kicd/README.md for the source register.
 * SCHOOL programme content is explicitly labelled as Glorious-specific and
 * must not be presented as an official CBC learning area.
 */

export const curriculumReviewedOn = "1 December 2026";

export interface OfficialSource {
  label: string;
  href: string;
  detail: string;
}

export const officialSources: readonly OfficialSource[] = [
  {
    label: "KICD — CBC materials",
    href: "https://kicd.ac.ke/cbc-materials/",
    detail: "Official CBC/CBE materials portal.",
  },
  {
    label: "KICD — Curriculum designs",
    href: "https://kicd.ac.ke/cbc-materials/curriculum-designs/",
    detail: "Official designs by education level.",
  },
  {
    label: "Pre-Primary designs",
    href: "https://kicd.ac.ke/cbc-materials/pre-primary/",
    detail: "Separate PP1 and PP2 curriculum designs.",
  },
  {
    label: "Lower Primary (Grades 1–3)",
    href: "https://kicd.ac.ke/cbc-materials/lower-primary/",
    detail: "Grade 1–3 curriculum design library.",
  },
  {
    label: "Upper Primary (Grades 4–6)",
    href: "https://kicd.ac.ke/cbc-materials/curriculum-designs/upper-primary-designs/",
    detail: "Separate Grade 4, 5 and 6 designs.",
  },
  {
    label: "Junior School (Grades 7–9)",
    href: "https://kicd.ac.ke/cbc-materials/curriculum-designs/junior-school-designs/",
    detail: "Separate Grade 7, 8 and 9 designs.",
  },
  {
    label: "Basic Education Curriculum Framework (2017)",
    href: "https://kicd.ac.ke/wp-content/uploads/2017/10/CURRICULUMFRAMEWORK.pdf",
    detail: "Framework for competencies, values and structure.",
  },
] as const;

export const coreCompetencies: readonly { name: string; detail: string }[] = [
  { name: "Communication and Collaboration", detail: "Sharing ideas and working well with others." },
  { name: "Self-efficacy", detail: "Confidence to take on tasks and keep learning." },
  { name: "Critical Thinking and Problem Solving", detail: "Asking questions and finding practical solutions." },
  { name: "Creativity and Imagination", detail: "Exploring new ideas and expressing them." },
  { name: "Citizenship", detail: "Responsible, respectful participation in community." },
  { name: "Digital Literacy", detail: "Confident, safe and responsible use of technology." },
  { name: "Learning to Learn", detail: "Building habits that support lifelong learning." },
] as const;

export const schoolValues: readonly string[] = [
  "Responsibility",
  "Respect",
  "Excellence",
  "Care and compassion",
  "Understanding and tolerance",
  "Honesty and trustworthiness",
  "Trust",
  "Being ethical",
] as const;

export type StageSlug =
  | "playgroup"
  | "pre-primary"
  | "lower-primary"
  | "upper-primary"
  | "junior-school";

export interface LearningAreaGroup {
  label: string;
  grades: string;
  areas: readonly string[];
  source?: { label: string; href: string };
  note?: string;
}

/** Verified learning-area lists from the official KICD pages (S5–S8). */
export const learningAreaGroups: Record<StageSlug, readonly LearningAreaGroup[]> = {
  playgroup: [
    {
      label: "School early-childhood programme",
      grades: "Playgroup",
      areas: [],
      note: "Playgroup is offered by the school as an early-childhood programme. It is not an official CBC grade, so no KICD learning-area list is claimed for it.",
    },
  ],
  "pre-primary": [
    {
      label: "Pre-Primary curriculum designs",
      grades: "PP1 and PP2",
      areas: [],
      source: {
        label: "KICD Pre-Primary designs",
        href: "https://kicd.ac.ke/cbc-materials/pre-primary/",
      },
      note: "KICD publishes separate PP1 and PP2 curriculum designs. The learning-area list is not rendered on the public KICD page, so it is not reproduced here. Families can view the official designs through the KICD link.",
    },
  ],
  "lower-primary": [
    {
      label: "Lower Primary learning areas",
      grades: "Grades 1–3",
      areas: [
        "English",
        "Kiswahili",
        "Mathematical Activities",
        "Environmental Activities",
        "Creative Activities",
        "Christian Religious Education",
        "Hindu Religious Education",
        "Islamic Religious Education",
        "Indigenous Languages",
      ],
      source: {
        label: "KICD Lower Primary",
        href: "https://kicd.ac.ke/cbc-materials/lower-primary/",
      },
      note: "KICD presents Grades 1–3 in one combined curriculum library.",
    },
  ],
  "upper-primary": ["4", "5", "6"].map((grade) => ({
    label: `Grade ${grade} learning areas`,
    grades: `Grade ${grade}`,
    areas: [
      "English",
      "Kiswahili",
      "Mathematics",
      "Science and Technology",
      "Agriculture",
      "Social Studies",
      "Creative Arts",
      "Christian Religious Education",
      "Hindu Religious Education",
      "Islamic Religious Education",
      "Arabic",
      "French",
      "German",
      "Indigenous Language",
      "Mandarin",
    ],
    source: {
      label: "KICD Upper Primary designs",
      href: "https://kicd.ac.ke/cbc-materials/curriculum-designs/upper-primary-designs/",
    },
  })),
  "junior-school": ["7", "8", "9"].map((grade) => ({
    label: `Grade ${grade} learning areas`,
    grades: `Grade ${grade}`,
    areas: [
      "English",
      "Kiswahili",
      "Mathematics",
      "Integrated Science",
      "Social Studies",
      "Agriculture",
      "Pre-Technical Studies",
      "Creative Arts and Sports",
      ...(grade === "9"
        ? []
        : ["Christian Religious Education"]),
      "Hindu Religious Education",
      "Islamic Religious Education",
      "Arabic",
      "French",
      "German",
      "Indigenous Language",
      "Mandarin",
    ],
    source: {
      label: "KICD Junior School designs",
      href: "https://kicd.ac.ke/cbc-materials/curriculum-designs/junior-school-designs/",
    },
    note:
      grade === "9"
        ? "The KICD Grade 9 page does not list Christian Religious Education. The school is verifying this against the official design before treating it as final."
        : undefined,
  })),
} as const;

export type PlaceholderKey =
  | "early-childhood"
  | "pre-primary"
  | "lower-primary"
  | "upper-primary"
  | "junior-school"
  | "computer-lab"
  | "german";

export interface ProgrammeInfo {
  slug: "computer-studies" | "german-language";
  title: string;
  eyebrow: string;
  statement: string;
  description: string;
  objectives: readonly string[];
  approach: string;
  activities: readonly string[];
  officialStatus: string;
  placeholder: PlaceholderKey;
}

export const schoolProgrammes: readonly ProgrammeInfo[] = [
  {
    slug: "computer-studies",
    title: "Computer Studies",
    eyebrow: "Glorious enrichment programme · Grades 1–9",
    statement:
      "Computer and German lessons are offered to all learners from Grade 1 to Grade 9.",
    description:
      "Computer lessons give every learner from Grade 1 to Grade 9 practical, age-appropriate experience with technology. The programme builds confidence with computer fundamentals and responsible digital habits that support learning across the curriculum.",
    objectives: [
      "Understand computer fundamentals and everyday hardware and software.",
      "Develop digital literacy and basic computer operations.",
      "Use keyboard and mouse skills with growing confidence.",
      "Create simple word-processed work and presentations.",
      "Practise internet safety and responsible technology use.",
    ],
    approach:
      "Short, practical sessions introduce one idea at a time and let learners practise it with guided, age-appropriate computer activities. Skills are revisited and extended as learners move through the grades.",
    activities: [
      "Recognising and naming common computer parts.",
      "Keyboard and mouse practice through simple tasks.",
      "Typing short words and sentences in a word processor.",
      "Creating a simple slide or digital poster.",
      "Discussing safe and responsible behaviour online.",
    ],
    officialStatus:
      "Offered by Glorious as an enrichment programme to all learners in Grades 1–9. Kenya's Basic Education Curriculum Framework lists Digital Literacy as a core competency and states that computer technology skills are integrated across learning areas; the school does not present Computer Studies as a standalone official CBC learning area.",
    placeholder: "computer-lab",
  },
  {
    slug: "german-language",
    title: "German Language",
    eyebrow: "Glorious enrichment programme · Grades 1–9",
    statement:
      "Computer and German lessons are offered to all learners from Grade 1 to Grade 9.",
    description:
      "German lessons introduce learners from Grade 1 to Grade 9 to everyday German through vocabulary, songs, greetings and simple conversations. Activities are matched to age and language level so that each learner can take part with confidence.",
    objectives: [
      "Learn useful German vocabulary for everyday situations.",
      "Greet others and introduce themselves in German.",
      "Listen and respond to simple spoken German.",
      "Practise pronunciation and reading short words and phrases.",
      "Write simple words and short sentences.",
    ],
    approach:
      "Lessons are practical and oral-first: learners listen, repeat, play language games and use short phrases in familiar situations. Reading and writing are introduced gently as learners progress.",
    activities: [
      "Greetings and simple introductions.",
      "Naming classroom objects and colours in German.",
      "Listening games and short songs.",
      "Reading short labelled words aloud.",
      "Writing a short German sentence or simple card.",
    ],
    officialStatus:
      "Offered by Glorious as an enrichment programme to all learners in Grades 1–9. KICD publishes German curriculum designs for Grades 4–6 and Grades 7–9; no official Grade 1–3 or Pre-Primary German design was verified, so the school does not describe German as an official CBC learning area in those grades.",
    placeholder: "german",
  },
] as const;

export function findProgramme(slug: string): ProgrammeInfo | undefined {
  return schoolProgrammes.find((programme) => programme.slug === slug);
}
