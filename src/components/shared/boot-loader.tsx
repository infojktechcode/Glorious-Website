"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/** Brief branded overlay that disappears as soon as the page is ready. */
export function BootLoader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (document.readyState === "complete") {
      requestAnimationFrame(() => setHidden(true));
      return;
    }
    const done = () => setHidden(true);
    window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);

  return (
    <div className="boot-overlay" data-hidden={hidden} aria-hidden="true">
      <Image
        src="/images/branding/school-logo.jpg"
        alt=""
        width={72}
        height={72}
        priority
        className="h-18 w-18 rounded-full bg-white object-contain shadow-lg"
      />
      <p className="font-display text-lg tracking-wide">Glorious Group of Schools</p>
      <div className="boot-track">
        <div className="boot-bar" />
      </div>
    </div>
  );
}
