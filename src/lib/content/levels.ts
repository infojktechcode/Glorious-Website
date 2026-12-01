/** Learning-journey content. School programme wording; official curriculum
 *  learning areas live in curriculum.ts and are attributed to KICD. */

import type { PlaceholderKey } from "./curriculum";

export interface LevelInfo {
  slug: string;
  name: string;
  shortName: string;
  grades: string;
  stage: "Early Years" | "Primary" | "Junior School";
  description: string;
  /** School programme focus, not a claim about official CBC requirements. */
  detail: string[];
  objectives: string[];
  approach: string;
  activities: string[];
  placeholder: PlaceholderKey;
  placeholderTitle: string;
  placeholderDescription: string;
  categoryKey: "learners" | "classrooms" | "teachers";
}

export const levels: readonly LevelInfo[] = [
  {
    slug: "playgroup",
    name: "Playgroup",
    shortName: "Playgroup",
    grades: "Playgroup",
    stage: "Early Years",
    description:
      "Our school early-childhood programme for children before Pre-Primary, built around play, relationships and a gentle start to school life.",
    detail: [
      "Playgroup is a school programme, not an official CBC grade.",
      "The focus is on learning through play, relationships and school readiness.",
      "Computer and German lessons begin in Grade 1 for all learners.",
    ],
    objectives: [
      "Build confidence through play-based learning.",
      "Develop language and communication in familiar situations.",
      "Explore early numeracy through stories, songs and games.",
      "Take part in creative and social activities.",
      "Develop social and emotional skills and environmental awareness.",
    ],
    approach:
      "Learners explore ideas through play, movement, stories, music and conversation. Routines and simple group activities help children feel secure and ready for Pre-Primary.",
    activities: [
      "Story time and picture talk.",
      "Counting songs and simple number games.",
      "Drawing, painting and making activities.",
      "Sharing, turn-taking and cooperative play.",
      "Caring for plants and noticing the world around us.",
    ],
    placeholder: "early-childhood",
    placeholderTitle: "Early childhood learning",
    placeholderDescription: "Approved early-years photograph to be added.",
    categoryKey: "learners",
  },
  {
    slug: "pre-primary",
    name: "Pre-Primary (PP1 & PP2)",
    shortName: "PP1 & PP2",
    grades: "PP1, PP2",
    stage: "Early Years",
    description:
      "Pre-Primary 1 and Pre-Primary 2 build on the early-years foundation and prepare learners for Grade 1. KICD publishes separate curriculum designs for each year.",
    detail: [
      "The early childhood years cover Playgroup, PP1 and PP2.",
      "Learning is active, practical and play-based.",
      "Computer and German lessons begin in Grade 1 for all learners.",
    ],
    objectives: [
      "Strengthen language and communication through stories and conversation.",
      "Develop early numeracy and problem-solving through play.",
      "Encourage creativity through art, music and movement.",
      "Practise sharing, cooperation and self-care.",
      "Build school readiness for the transition to Grade 1.",
    ],
    approach:
      "PP1 and PP2 use play, routines and hands-on activities to develop foundational skills. PP2 gradually introduces more independent work as learners approach Grade 1.",
    activities: [
      "Listening to and retelling simple stories.",
      "Sorting, matching and counting activities.",
      "Creative art, music and movement.",
      "Simple group tasks and role play.",
      "Practising classroom routines and self-care.",
    ],
    placeholder: "pre-primary",
    placeholderTitle: "Pre-primary learners",
    placeholderDescription: "Approved Pre-Primary photograph to be added.",
    categoryKey: "teachers",
  },
  {
    slug: "lower-primary",
    name: "Lower Primary",
    shortName: "Grades 1–3",
    grades: "Grades 1–3",
    stage: "Primary",
    description:
      "Grades 1 to 3 establish the foundations of literacy, numeracy, communication and positive learning habits within Kenya's Lower Primary structure.",
    detail: [
      "Foundational learning in literacy and numeracy is the priority.",
      "Creativity, values and competency development are part of everyday learning.",
      "Computer lessons and German lessons are offered to every learner in Grades 1–3.",
    ],
    objectives: [
      "Read and write with growing fluency and confidence.",
      "Use numbers and solve simple everyday problems.",
      "Communicate clearly in speech and in writing.",
      "Take part in creative and practical activities.",
      "Show responsibility, respect and care for others.",
    ],
    approach:
      "Short, focused lessons combine teacher guidance with practical tasks, group work and play. Learners are encouraged to explain their thinking and apply skills in familiar situations.",
    activities: [
      "Reading simple texts and telling stories.",
      "Number games and practical measuring tasks.",
      "Drawing, modelling and simple writing tasks.",
      "Pair and group discussion activities.",
      "Classroom jobs and routines that build responsibility.",
    ],
    placeholder: "lower-primary",
    placeholderTitle: "Lower primary learning",
    placeholderDescription: "Approved classroom photograph to be added.",
    categoryKey: "classrooms",
  },
  {
    slug: "upper-primary",
    name: "Upper Primary",
    shortName: "Grades 4–6",
    grades: "Grades 4–6",
    stage: "Primary",
    description:
      "Grades 4 to 6 deepen knowledge and practical skills, with growing emphasis on critical thinking, problem-solving and independent learning.",
    detail: [
      "Learners build on the foundations laid in Lower Primary.",
      "Practical learning helps connect ideas to real-life situations.",
      "Computer lessons and German lessons are offered to every learner in Grades 4–6.",
    ],
    objectives: [
      "Develop deeper understanding across the learning areas.",
      "Apply knowledge through practical and investigative tasks.",
      "Think critically and solve problems in pairs and groups.",
      "Communicate ideas clearly and respectfully.",
      "Take increasing responsibility for their own learning.",
    ],
    approach:
      "Lessons combine discussion, investigation and hands-on work. Teachers model good practice, then give learners opportunities to try, reflect and improve their work.",
    activities: [
      "Simple investigations and project tasks.",
      "Group problem-solving and discussion.",
      "Practical work in science, agriculture and creative arts.",
      "Short written explanations and presentations.",
      "Reviewing and improving their own work.",
    ],
    placeholder: "upper-primary",
    placeholderTitle: "Upper primary learning",
    placeholderDescription: "Approved classroom photograph to be added.",
    categoryKey: "classrooms",
  },
  {
    slug: "junior-school",
    name: "Junior School",
    shortName: "Grades 7–9",
    grades: "Grades 7–9",
    stage: "Junior School",
    description:
      "Grades 7 to 9 focus on applying knowledge and skills, thinking critically and creatively, and growing ready for the next stage of education.",
    detail: [
      "Learning connects knowledge across different areas.",
      "Collaboration, digital literacy and talent development are emphasised.",
      "Computer lessons and German lessons are offered to every learner in Grades 7–9.",
      "Grade 9 completes the school's Junior School phase; senior school pathways are not offered at this school.",
    ],
    objectives: [
      "Apply knowledge and skills to unfamiliar situations.",
      "Think critically and creatively about problems and ideas.",
      "Communicate and collaborate effectively with others.",
      "Use digital tools safely and responsibly.",
      "Explore talents and consider future study pathways.",
    ],
    approach:
      "Learners take on more independent and collaborative work, including projects and discussions that connect learning areas. Teachers support learners to plan, evaluate and present their work.",
    activities: [
      "Cross-curricular projects and presentations.",
      "Debates, discussions and problem-solving challenges.",
      "Practical digital-literacy tasks.",
      "Talent development through sport, arts and clubs.",
      "Guidance conversations about future learning pathways.",
    ],
    placeholder: "junior-school",
    placeholderTitle: "Junior school learners",
    placeholderDescription: "Approved photograph to be added.",
    categoryKey: "teachers",
  },
] as const;

export function findLevel(slug: string): LevelInfo | undefined {
  return levels.find((level) => level.slug === slug);
}
