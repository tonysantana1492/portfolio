"use client";

import { useEffect, useRef } from "react";

/** How long after the last scroll event the animations resume. */
const RESUME_AFTER_MS = 200;

/**
 * Pauses the CSS animations inside it while the page scrolls and while it is off screen.
 * Animations on SVG children (the contribution graph's wave) cannot run on the compositor, so the
 * browser repaints them every frame; pausing them keeps scrolling at full frame rate.
 *
 * It sets `data-animations="paused"` on its own element without re-rendering; the stylesheet
 * turns that into `animation-play-state: paused` for the elements that opt in.
 */
export function ScrollPausedAnimations({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let visible = false;
    let scrolling = false;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    const apply = () => {
      const paused = !visible || scrolling;
      if ((element.dataset.animations === "paused") !== paused) {
        element.dataset.animations = paused ? "paused" : "running";
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      apply();
    });
    observer.observe(element);

    const onScroll = () => {
      if (!scrolling) {
        scrolling = true;
        apply();
      }
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        scrolling = false;
        apply();
      }, RESUME_AFTER_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearTimeout(resumeTimer);
    };
  }, []);

  return (
    <div ref={ref} data-animations="paused" className={className}>
      {children}
    </div>
  );
}
