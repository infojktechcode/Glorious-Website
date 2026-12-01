import {
  Baby,
  BookOpen,
  GraduationCap,
  Languages,
  Laptop,
  LibraryBig,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import type { PlaceholderKey } from "@/lib/content/curriculum";

const placeholderIcons: Record<PlaceholderKey, LucideIcon> = {
  "early-childhood": Baby,
  "pre-primary": GraduationCap,
  "lower-primary": BookOpen,
  "upper-primary": LibraryBig,
  "junior-school": UsersRound,
  "computer-lab": Laptop,
  german: Languages,
};

interface CurriculumPlaceholderProps {
  kind: PlaceholderKey;
  title: string;
  description: string;
  aspectRatio?: "16:9" | "4:3";
  className?: string;
}

/** Designed placeholder for a curriculum/programme photograph. */
export function CurriculumPlaceholder({
  kind,
  title,
  description,
  aspectRatio = "4:3",
  className,
}: CurriculumPlaceholderProps) {
  return (
    <ImagePlaceholder
      label={title}
      icon={placeholderIcons[kind]}
      title={title}
      description={description}
      aspectRatio={aspectRatio}
      className={className}
    />
  );
}
