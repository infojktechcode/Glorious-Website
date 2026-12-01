"use client";

import { useState, useTransition } from "react";
import { updateEnquiryStatus } from "@/features/content/actions";
import type { EnquiryStatus } from "@/types/database";

const statuses: EnquiryStatus[] = ["new", "contacted", "follow_up", "closed"];

export function EnquiryStatusSelect({
  id,
  status,
}: {
  id: string;
  status: EnquiryStatus;
}) {
  const [current, setCurrent] = useState(status);
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  return (
    <div>
      <select
        aria-label="Enquiry status"
        value={current}
        disabled={pending}
        className="h-9 rounded-lg border border-brand-line bg-white px-2 text-sm disabled:opacity-60"
        onChange={(event) => {
          const next = event.target.value as EnquiryStatus;
          setCurrent(next);
          startTransition(async () => {
            const result = await updateEnquiryStatus(id, next);
            setFailed(!result.ok);
          });
        }}
      >
        {statuses.map((item) => (
          <option key={item} value={item}>
            {item.replace("_", " ")}
          </option>
        ))}
      </select>
      {failed ? <p className="mt-1 text-xs text-red-700">Update failed</p> : null}
    </div>
  );
}
