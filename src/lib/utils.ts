import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Build a wa.me link from the configured number and message. */
export function whatsappHref(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Convert a supplied Kenyan 07… number to an international tel: href. */
export function toTelHref(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.startsWith("0") && digits.length === 10) {
    return `tel:+254${digits.slice(1)}`;
  }
  return `tel:${digits}`;
}

/** Split plain text into paragraphs without ever interpreting markup. */
export function toParagraphs(value: string): string[] {
  return value
    .split(/\r?\n\s*\r?\n|\n/g)
    .map((line) => line.trim())
    .filter(Boolean);
}
