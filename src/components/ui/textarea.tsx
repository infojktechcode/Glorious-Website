import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-28 w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-slate-400 transition-colors hover:border-brand-navy/40 focus:border-brand-navy focus:outline-none disabled:bg-brand-soft aria-[invalid=true]:border-red-500",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
