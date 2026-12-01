import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "h-11 w-full rounded-lg border border-brand-line bg-white px-3.5 text-sm text-brand-ink placeholder:text-slate-400 transition-colors hover:border-brand-navy/40 focus:border-brand-navy focus:outline-none disabled:bg-brand-soft aria-[invalid=true]:border-red-500",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
