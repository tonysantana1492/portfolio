"use client";

import { useCallback } from "react";

import { MailIcon } from "lucide-react";
import { decodeEmail } from "@/lib/string";
import { cn } from "@/lib/utils";

/** The dotted band behind the coordinates, with a soft spotlight that follows the pointer. */
export function SpotlightBand({ className, children }: React.ComponentProps<"div">) {
  const onMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  }, []);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the pointer only moves a decorative light.
    <div
      onMouseMove={onMove}
      className={cn(
        "relative overflow-hidden bg-background",
        "[background-image:radial-gradient(240px_circle_at_var(--mx,78%)_var(--my,45%),color-mix(in_oklab,var(--color-brand)_26%,transparent),transparent_70%),radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)]",
        "[background-size:100%_100%,14px_14px]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function GetInTouchButton({ email }: { email: string }) {
  return (
    <a
      href={`mailto:${decodeEmail(email)}`}
      className="bp-btn inline-flex h-9 items-center gap-2 rounded-full bg-surface px-4 font-medium text-foreground text-sm shadow-[inset_0_0_0_1px] shadow-border"
    >
      <MailIcon className="size-4" />
      Get in touch
    </a>
  );
}
