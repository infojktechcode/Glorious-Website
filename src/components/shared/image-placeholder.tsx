import type { LucideIcon } from "lucide-react";
import { Image as ImageIcon } from "lucide-react";
import {
  getCategoryDefinition,
  type GalleryCategoryKey,
} from "@/lib/content/gallery-categories";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  /** Use a seeded gallery category when the photo belongs to the gallery. */
  category?: GalleryCategoryKey;
  /** Label for curriculum/programme placeholders that are not gallery categories. */
  label?: string;
  title?: string;
  description?: string;
  aspectRatio?: "16:9" | "4:3";
  variant?: "compact" | "large";
  icon?: LucideIcon;
  className?: string;
}

/**
 * Designed, clearly-labelled stand-in for an approved school photograph.
 * It never renders a broken image, a remote placeholder service or a
 * stock photo. Text is real DOM text so it is fully accessible.
 */
export function ImagePlaceholder({
  category,
  label,
  title,
  description,
  aspectRatio,
  variant = "large",
  icon,
  className,
}: ImagePlaceholderProps) {
  // Single flag: no approved photos yet, so no placeholder is rendered.
  if (!hasSchoolPhotos) return null;

  const definition = category ? getCategoryDefinition(category) : undefined;
  const Icon = icon ?? definition?.icon ?? ImageIcon;
  const ratio = aspectRatio ?? definition?.aspectRatio ?? "4:3";
  const heading = title ?? label ?? definition?.name ?? "School photograph";
  const subtext =
    description ?? definition?.description ?? "School photograph to be added.";
  const isCompact = variant === "compact";

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-brand-navy/20 bg-gradient-to-br from-white to-brand-soft text-center",
        ratio === "16:9" ? "aspect-[16/9]" : "aspect-[4/3]",
        isCompact ? "px-4" : "px-6",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(7,140,69,0.07), transparent 42%), radial-gradient(circle at 88% 82%, rgba(18,75,131,0.08), transparent 45%)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-brand-green/50"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-brand-gold/60"
      />

      <div className="relative z-10 flex max-w-sm flex-col items-center gap-2.5">
        <span
          className={cn(
            "flex items-center justify-center rounded-full bg-brand-soft text-brand-navy ring-1 ring-brand-navy/10",
            isCompact ? "h-9 w-9" : "h-12 w-12",
          )}
        >
          <Icon className={isCompact ? "h-4 w-4" : "h-5 w-5"} aria-hidden="true" />
        </span>
        <p
          className={cn(
            "font-semibold text-brand-deep",
            isCompact ? "text-xs" : "text-sm sm:text-base",
          )}
        >
          {heading}
        </p>
        {!isCompact ? (
          <p className="text-xs leading-relaxed text-slate-500 sm:text-sm">
            {subtext}
          </p>
        ) : null}
        <span className="rounded-full bg-brand-gold/15 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-[#8a6810]">
          School photograph to be added
        </span>
      </div>
    </div>
  );
}
