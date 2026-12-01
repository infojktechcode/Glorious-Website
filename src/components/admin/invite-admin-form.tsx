"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FeedbackAlert, useFeedback } from "@/components/admin/feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { inviteAdminUser } from "@/features/content/actions";

export function InviteAdminForm() {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState<"super_admin" | "content_admin">("content_admin");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setPending(true);
    try {
      const result = await inviteAdminUser({ email, displayName, role });
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) {
        setEmail("");
        setDisplayName("");
        router.refresh();
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="surface-card max-w-xl space-y-4 p-5">
      <FeedbackAlert feedback={feedback} />
      <h2 className="text-lg font-semibold text-brand-deep">Invite an administrator</h2>
      <div className="space-y-1.5">
        <Label htmlFor="invite-email">Email</Label>
        <Input id="invite-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="invite-name">Display name</Label>
        <Input id="invite-name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="invite-role">Role</Label>
        <select
          id="invite-role"
          value={role}
          onChange={(e) => setRole(e.target.value as typeof role)}
          className="h-11 w-full rounded-lg border border-brand-line bg-white px-3 text-sm"
        >
          <option value="content_admin">Content admin</option>
          <option value="super_admin">Super admin</option>
        </select>
      </div>
      <Button type="submit" variant="green" disabled={pending}>
        {pending ? "Sending…" : "Send invitation"}
      </Button>
    </form>
  );
}
