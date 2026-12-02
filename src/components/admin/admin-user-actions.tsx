"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FeedbackAlert, useFeedback } from "@/components/admin/feedback";
import { deleteAdminUser, resendAdminInvite } from "@/features/content/actions";

interface Props {
  id: string;
  name: string;
  email: string;
  isInvited: boolean;
  isSelf: boolean;
}

export function AdminUserActions({ id, name, email, isInvited, isSelf }: Props) {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  async function resend() {
    setFeedback(null);
    setPending(true);
    try {
      const result = await resendAdminInvite(id);
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) router.refresh();
    } finally {
      setPending(false);
    }
  }

  async function remove() {
    setFeedback(null);
    setPending(true);
    try {
      const result = await deleteAdminUser(id);
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) {
        setOpen(false);
        router.refresh();
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {isInvited ? (
        <Button type="button" variant="outline" size="sm" onClick={resend} disabled={pending}>
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          Resend invite
        </Button>
      ) : null}
      {!isSelf ? (
        <Button type="button" variant="danger" size="sm" onClick={() => setOpen(true)}>
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Delete
        </Button>
      ) : null}
      <FeedbackAlert feedback={feedback} />
      {open ? (
        <Dialog title="Delete administrator" onClose={() => setOpen(false)}>
          <p className="text-sm text-slate-600">
            This will permanently delete <strong>{name}</strong> ({email}) and remove their admin access. This cannot be undone.
          </p>
          <div className="mt-5 flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="button" variant="danger" size="sm" onClick={remove} disabled={pending}>
              {pending ? "Deleting…" : "Delete admin"}
            </Button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}

function Dialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deep/60 px-4" role="presentation" onClick={onClose}>
      <div className="surface-card w-full max-w-md p-6" role="dialog" aria-modal="true" aria-label={title} onClick={(event) => event.stopPropagation()}>
        <h2 className="heading-display text-xl">{title}</h2>
        <div className="mt-3">{children}</div>
      </div>
    </div>
  );
}
