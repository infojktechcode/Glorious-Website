/**
 * "Nurturing the whole learner" content.
 * The current copy is kept as a fallback. Replace `detail` and `stat` with
 * approved school copy when available. Do not invent facts here.
 */
export interface WholeLearnerPillar {
  id: "learning" | "character" | "creativity" | "growth";
  title: string;
  fallback: string;
  /** One or two sentences of approved detail, e.g. the German Trip or Free Fun Day. */
  detail: string;
  /** Optional small label such as a verified programme name. No invented statistics. */
  stat: string;
}

export const wholeLearner = {
  pillars: [
    {
      id: "learning",
      title: "Learning",
      fallback: "A focus on learning across every stage from Playgroup to Grade 9.",
      // TODO(school): add approved detail about the learning approach.
      detail: "",
      stat: "",
    },
    {
      id: "character",
      title: "Character development",
      fallback: "Guiding learners as they grow in confidence and responsibility.",
      // TODO(school): add approved detail about guiding and counselling.
      detail: "",
      stat: "",
    },
    {
      id: "creativity",
      title: "Creativity",
      fallback: "Space for creativity through enrichment and school-life activities.",
      // TODO(school): e.g. what happens on the Glorious German Trip or Free Fun Day.
      detail: "",
      stat: "",
    },
    {
      id: "growth",
      title: "Personal growth",
      fallback: "Supporting each learner's journey with care and encouragement.",
      // TODO(school): add approved detail about learner support and growth.
      detail: "",
      stat: "",
    },
  ],
  quote: {
    // TODO(school): add an approved quote plus the person's name and role.
    text: "",
    name: "",
    role: "",
  },
} satisfies {
  pillars: WholeLearnerPillar[];
  quote: { text: string; name: string; role: string };
};
