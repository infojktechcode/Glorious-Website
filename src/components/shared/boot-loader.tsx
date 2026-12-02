import Image from "next/image";

/**
 * Brief branded overlay. It is CSS-only so the page never waits for hydration
 * to reveal the hero; it fades out on its own shortly after first paint.
 */
export function BootLoader() {
  return (
    <div className="boot-overlay" aria-hidden="true">
      <Image
        src="/images/branding/school-logo.jpg"
        alt=""
        width={72}
        height={72}
        className="h-18 w-18 rounded-full bg-white object-contain shadow-lg"
      />
      <p className="font-display text-lg tracking-wide">Glorious Group of Schools</p>
      <div className="boot-track">
        <div className="boot-bar" />
      </div>
    </div>
  );
}
