import type { LucideIcon } from "lucide-react";
import { Cctv, MessagesSquare } from "lucide-react";

export type IconKey = "cctv" | "counselling";

export interface FacilityInfo {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  categoryKey: "classrooms" | "campus" | "learners";
}

/** Only facilities the school actually has are listed. */
export const facilities: readonly FacilityInfo[] = [
  {
    id: "cctv-surveillance",
    title: "CCTV Surveillance",
    description:
      "CCTV surveillance helps keep the school environment safe and secure.",
    icon: Cctv,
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
