"use client";

import { useEffect } from "react";

import { X } from "lucide-react";
import { useTheme } from "next-themes";
import { Toaster as NotificationCenter, toast } from "sonner-ssr/sonner";

export { toast };

/**
 * A closed card takes keyboard focus with it, and the next Tab would start from the end
 * of the page. This resumes from the control that was in use before the card.
 */
function useResumeFocus() {
  useEffect(() => {
    let origin: HTMLElement | null = null;
    let inNotice = false;
    const isNotice = (target: EventTarget | null) =>
      target instanceof Element && target.closest("[data-sonner-toaster]") !== null;

    const onFocus = ({ target }: FocusEvent) => {
      inNotice = isNotice(target);
      // Menu items disappear with their menu, so the control that opened it is kept.
      if (!inNotice && target instanceof HTMLElement && !target.closest('[role="menu"]')) {
        origin = target;
      }
    };
    const onPointerDown = ({ target }: PointerEvent) => {
      if (!isNotice(target)) inNotice = false;
    };
    const onKeyDown = ({ key }: KeyboardEvent) => {
      if (key !== "Tab" || !inNotice || document.activeElement !== document.body) return;
      inNotice = false;
      if (origin?.isConnected) origin.focus({ preventScroll: true });
    };

    const controller = new AbortController();
    const options = { capture: true, signal: controller.signal };
    document.addEventListener("focusin", onFocus, options);
    document.addEventListener("pointerdown", onPointerDown, options);
    document.addEventListener("keydown", onKeyDown, options);
    return () => controller.abort();
  }, []);
}

export function Toaster() {
  const { resolvedTheme } = useTheme();
  useResumeFocus();

  return (
    <NotificationCenter
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      className="portfolio-notices"
      toastOptions={{ unstyled: true }}
      closeOnHover={false}
      icons={{
        close: <X size={16} />,
      }}
      visibleToasts={4}
      closeButton
      duration={5000}
    />
  );
}
