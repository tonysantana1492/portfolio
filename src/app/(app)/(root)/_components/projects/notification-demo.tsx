"use client";

import { toast } from "@/components/ui/notifications";

export function NotificationDemo() {
  return (
    <button
      type="button"
      className="cursor-pointer py-2 font-semibold underline underline-offset-4"
      onClick={() =>
        toast.success("Powered by Sonner SSR", {
          description: "This portfolio uses my library for copy confirmations and PDF exports.",
          duration: 8000,
        })
      }
    >
      Try a notification
    </button>
  );
}
