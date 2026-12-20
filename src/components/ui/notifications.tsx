"use client";

import { useTheme } from "next-themes";
import { Toaster as NotificationCenter, toast } from "sonner-ssr/sonner";

export { toast };

export function Toaster() {
  const { resolvedTheme } = useTheme();

  return (
    <NotificationCenter
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      richColors
      visibleToasts={4}
      closeButton
      duration={5000}
    />
  );
}
