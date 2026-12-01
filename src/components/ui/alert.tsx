import * as React from "react";
import { cn } from "@/lib/utils";

type AlertTone = "info" | "success" | "error" | "warning";

const tones: Record<AlertTone, string> = {
  info: "border-brand-navy/20 bg-brand-navy/5 text-brand-deep",
  success: "border-brand-green/25 bg-brand-green/5 text-brand-green-dark",
  error: "border-red-200 bg-red-50 text-red-800",
  warning: "border-brand-gold/40 bg-brand-gold/10 text-[#7a5d10]",
};

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: AlertTone;
  title?: string;
}

export function Alert({
  tone = "info",
  title,
  className,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("rounded-lg border px-4 py-3 text-sm", tones[tone], className)}
      {...props}
    >
      {title ? <p className="font-semibold">{title}</p> : null}
      {children ? <div className="mt-1 leading-relaxed">{children}</div> : null}
    </div>
  );
}
