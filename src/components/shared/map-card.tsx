import { school } from "@/lib/content/school";
import { cn } from "@/lib/utils";

/** Google Maps embed using the single shared location query. */
export function MapCard({
  aspect = "4:3",
  className,
}: {
  aspect?: "4:3" | "16:9";
  className?: string;
}) {
  const query = encodeURIComponent(school.mapQuery);
  const embedUrl = `https://www.google.com/maps?q=${query}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

  return (
    <div className={cn("surface-card overflow-hidden", className)}>
      <div
        className={cn(
          "w-full overflow-hidden bg-brand-soft",
          aspect === "16:9" ? "aspect-[16/9]" : "aspect-[4/3]",
        )}
      >
        <iframe
          title="Map showing Glorious Group of Schools in Sixers, Kitengela"
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      </div>
      <div className="space-y-2 p-4 text-sm">
        <p className="text-slate-600">
          <strong className="text-brand-deep">How to find us:</strong>{" "}
          {school.location}
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex font-semibold text-brand-navy underline decoration-brand-navy/30 underline-offset-2 hover:decoration-brand-navy"
        >
          Get directions →
        </a>
      </div>
    </div>
  );
}
