import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="heading-display mt-2 text-2xl leading-tight sm:text-3xl lg:text-[2.35rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
