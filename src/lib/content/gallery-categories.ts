import type { LucideIcon } from "lucide-react";
import {
  Building2,
  GraduationCap,
  MonitorSmartphone,
  UsersRound,
  Trophy,
} from "lucide-react";

export type GalleryCategoryKey =
  | "campus"
  | "learners"
  | "classrooms"
  | "teachers"
  | "sports-events";

export interface GalleryCategoryDefinition {
  key: GalleryCategoryKey;
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  aspectRatio: "16:9" | "4:3";
  storageFolder: string;
}

export const galleryCategories: readonly GalleryCategoryDefinition[] = [
  {
    key: "campus",
    name: "School Buildings & Compound",
    slug: "school-buildings-and-compound",
    description: "Our campus, buildings and outdoor learning spaces.",
    icon: Building2,
    aspectRatio: "16:9",
    storageFolder: "campus",
  },
  {
    key: "learners",
    name: "Learners in School Uniforms",
    slug: "learners-in-school-uniforms",
    description: "Our learners representing Glorious in their school uniforms.",
    icon: GraduationCap,
    aspectRatio: "4:3",
    storageFolder: "learners",
  },
  {
    key: "classrooms",
    name: "Classrooms & Computer Laboratory",
    slug: "classrooms-and-computer-laboratory",
    description: "Learning spaces and computer lessons for Grades 1–9.",
    icon: MonitorSmartphone,
    aspectRatio: "4:3",
    storageFolder: "classrooms",
  },
  {
    key: "teachers",
    name: "Teachers & Learner Interaction",
    slug: "teachers-and-learner-interaction",
    description: "Teachers guiding, supporting and learning alongside learners.",
    icon: UsersRound,
    aspectRatio: "4:3",
    storageFolder: "teachers",
  },
  {
    key: "sports-events",
    name: "Sports, Events & Extracurricular Activities",
    slug: "sports-events-and-extracurricular-activities",
    description: "Sport, school events, the German Trip and Free Fun Day.",
    icon: Trophy,
    aspectRatio: "16:9",
    storageFolder: "sports-events",
  },
] as const;

export function getCategoryDefinition(
  key: GalleryCategoryKey,
): GalleryCategoryDefinition {
  const found = galleryCategories.find((category) => category.key === key);
  if (!found) throw new Error(`Unknown gallery category: ${key}`);
  return found;
}
