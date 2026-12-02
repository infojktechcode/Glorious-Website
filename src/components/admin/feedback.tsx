"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/alert";

export interface Feedback {
  tone: "success" | "error";
  message: string;
}

export function useFeedback() {
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  return { feedback, setFeedback };
}

export function FeedbackAlert({ feedback }: { feedback: Feedback | null }) {
  if (!feedback) return null;
  return (
    <Alert tone={feedback.tone} title={feedback.tone === "success" ? "Saved" : "Error"} className="toast-in">
      {feedback.message}
    </Alert>
  );
}
