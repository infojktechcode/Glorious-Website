import type { LucideIcon } from "lucide-react";
import { Cctv, HeartPulse, MonitorPlay, MessagesSquare } from "lucide-react";

export type IconKey = "tv" | "cctv" | "health" | "counselling";

export interface FacilityInfo {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  categoryKey: "classrooms" | "campus" | "learners";
}

/** Only facilities named in the supplied brochure are listed. */
export const facilities: readonly FacilityInfo[] = [
  {
    id: "tv-learning-centre",
    title: "Modern TV Learning Centre",
    description:
      "A dedicated learning centre supporting teaching and learning at the school.",
    icon: MonitorPlay,
    categoryKey: "classrooms",
  },
  {
    id: "cctv-surveillance",
    title: "CCTV Surveillance",
    description:
      "CCTV surveillance helps keep the school environment safe and secure.",
    icon: Cctv,
    categoryKey: "campus",
  },
  {
    id: "nurse-station",
    title: "Nurse Station & First Aid",
    description:
      "A nurse station and first aid kit support learners' health and wellbeing on campus.",
    icon: HeartPulse,
    categoryKey: "campus",
  },
  {
    id: "guidance-counselling",
    title: "Guidance & Counselling",
    description:
      "Guiding and counselling services are available to support learners.",
    icon: MessagesSquare,
    categoryKey: "learners",
  },
] as const;
