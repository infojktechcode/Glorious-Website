"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { school } from "@/lib/content/school";
import { whatsappHref } from "@/lib/utils";

const href = whatsappHref(school.whatsapp.number, school.whatsapp.message);

/** Public-site only. Hides when the footer is in view so links stay clear. */
export function WhatsAppButton() {
  const [overFooter, setOverFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setOverFooter(Boolean(entry?.isIntersecting)),
      { threshold: 0 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Glorious Group of Schools"
      className={`btn-lift fixed bottom-20 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-3 text-sm font-semibold text-white shadow-lg transition-opacity duration-200 hover:bg-brand-green-dark focus-visible:outline-brand-gold sm:bottom-6 sm:right-6 ${
        overFooter ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
