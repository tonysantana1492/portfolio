"use client";

import { useCallback, useSyncExternalStore } from "react";

import dynamic from "next/dynamic";

import type { ContactCodeProps } from "@/components/shared/v-card-qrcode";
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

const ContactCode = dynamic(() =>
  import("@/components/shared/v-card-qrcode").then((module) => module.VCardQR)
);
const desktop = "(min-width: 40rem)";
function subscribe(change: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}
export function DesktopContactCode(props: ContactCodeProps) {
  const visible = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktop).matches,
    () => false
  );
  return (
    <div className="bp-float size-16 shrink-0 self-end max-sm:hidden">
      {visible && <ContactCode {...props} size={64} />}
    </div>
  );
}
