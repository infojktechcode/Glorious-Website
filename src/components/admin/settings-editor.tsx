"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FeedbackAlert, useFeedback } from "@/components/admin/feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveSetting } from "@/features/content/actions";

export interface AdminSetting {
  key: string;
  value: string;
  isList: boolean;
}

export function SettingsEditor({ settings }: { settings: AdminSetting[] }) {
  const router = useRouter();
  const { feedback, setFeedback } = useFeedback();
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(settings.map((setting) => [setting.key, setting.value])),
  );
  const [pendingKey, setPendingKey] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>, setting: AdminSetting) {
    event.preventDefault();
    setFeedback(null);
    setPendingKey(setting.key);
    try {
      const raw = values[setting.key] ?? "";
      const value = setting.isList
        ? raw.split(",").map((item) => item.trim()).filter(Boolean)
        : raw;
      const result = await saveSetting({ key: setting.key, value });
      setFeedback({ tone: result.ok ? "success" : "error", message: result.message });
      if (result.ok) router.refresh();
    } finally {
      setPendingKey(null);
    }
  }

  return (
    <div className="space-y-4">
      <FeedbackAlert feedback={feedback} />
      {settings.map((setting) => (
        <form
          key={setting.key}
          onSubmit={(event) => onSubmit(event, setting)}
          noValidate
          className="surface-card flex flex-col gap-3 p-5 sm:flex-row sm:items-end"
        >
          <div className="flex-1 space-y-1.5">
            <Label htmlFor={`setting-${setting.key}`}>
              {setting.key.replaceAll("_", " ")}
            </Label>
            <Input
              id={`setting-${setting.key}`}
              value={values[setting.key] ?? ""}
              maxLength={500}
              onChange={(event) =>
                setValues((current) => ({ ...current, [setting.key]: event.target.value }))
              }
            />
            {setting.isList ? (
              <p className="text-xs text-slate-500">Separate multiple values with commas.</p>
            ) : null}
          </div>
          <Button type="submit" size="sm" disabled={pendingKey === setting.key}>
            {pendingKey === setting.key ? "Saving…" : "Save"}
          </Button>
        </form>
      ))}
    </div>
  );
}
