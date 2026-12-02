import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
}

export function EmptyState({ title, description, icon: Icon = Inbox }: EmptyStateProps) {
  return (
    <div className="surface-card toast-in flex flex-col items-center gap-3 bg-gradient-to-b from-white to-brand-soft px-6 py-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-navy shadow-soft ring-1 ring-brand-line">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="text-lg font-semibold text-brand-deep">{title}</h3>
      <p className="max-w-md text-sm text-slate-600">{description}</p>
    </div>
  );
}
