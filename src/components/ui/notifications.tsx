"use client";

import { CircleAlert, CircleCheck, LoaderCircle, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Toaster as NotificationCenter, toast } from "sonner-ssr/sonner";

export { toast };

export function Toaster() {
  const { resolvedTheme } = useTheme();

  return (
    <NotificationCenter
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      className="portfolio-notices"
      toastOptions={{ unstyled: true }}
      closeOnHover={false}
      icons={{
        success: <CircleCheck strokeWidth={2.25} />,
        loading: <LoaderCircle className="motion-safe:animate-spin" />,
        error: <CircleAlert />,
        close: <X size={16} />,
      }}
      visibleToasts={4}
      closeButton
      duration={5000}
    />
  );
}
