"use client";

import { useEffect, useRef } from "react";

/** A thin brand-colored bar under the header that fills as the reader scrolls the page. */
export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      barRef.current?.style.setProperty("transform", `scaleX(${progress})`);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div aria-hidden className="fixed inset-x-0 top-14 z-40 h-0.5 bg-muted">
      <div
        ref={barRef}
        className="h-full origin-left scale-x-0 bg-brand shadow-[0_0_12px] shadow-brand"
      />
    </div>
  );
}
