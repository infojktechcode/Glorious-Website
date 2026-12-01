"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ActionResult } from "@/features/content/actions";

export function DeleteButton({
  action,
  label = "Delete",
}: {
  action: () => Promise<ActionResult>;
  label?: string;
}) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div>
      <Button
        type="button"
        variant="danger"
        size="sm"
        disabled={pending}
        onClick={async () => {
          setPending(true);
          setFailed(false);
          try {
            const result = await action();
            setFailed(!result.ok);
          } finally {
            setPending(false);
          }
        }}
      >
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        {pending ? "Deleting…" : label}
      </Button>
      {failed ? <p className="mt-1 text-xs text-red-700">Delete failed</p> : null}
    </div>
  );
}
