"use client";

import { useCallback } from "react";
import { flushSync } from "react-dom";

import { MoonStarIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const REVEAL_DURATION_MS = 650;

export function ToggleTheme() {
  const { resolvedTheme, setTheme } = useTheme();

  const handleToggle = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const next = resolvedTheme === "dark" ? "light" : "dark";
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!document.startViewTransition || reduceMotion) {
        setTheme(next);
        return;
      }

      // The new theme grows as a circle from the button until it covers the farthest corner.
      const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
      const x = left + width / 2;
      const y = top + height / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
            },
            {
              duration: REVEAL_DURATION_MS,
              easing: "cubic-bezier(0.4, 0, 0.2, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => undefined);
    },
    [resolvedTheme, setTheme]
  );

  return (
    <Button variant="ghost" size="icon" className="bp-btn size-9" onClick={handleToggle}>
      <MoonStarIcon className="hidden text-primary [html.dark_&]:block" />
      <SunIcon className="hidden text-primary [html.light_&]:block" />
      <span className="sr-only">Toggle Theme</span>
    </Button>
  );
}
