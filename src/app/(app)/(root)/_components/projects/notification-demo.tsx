"use client";

import { CloudUpload } from "lucide-react";
import { toast } from "@/components/ui/notifications";

const id = "deployment-demo";
let timer: number | undefined;

function stop() {
  window.clearTimeout(timer);
}

function runDemo() {
  stop();

  function progress(title: string, percent: number, next: () => void) {
    toast.loading(title, {
      id,
      description: (
        <>
          Sonner SSR · Deployment demo
          <progress
            className="task-progress"
            aria-label="Deployment progress"
            value={percent}
            max={100}
          />
        </>
      ),
      onDismiss: stop,
    });
    timer = window.setTimeout(next, 1400);
  }

  function review() {
    toast("Publish the preview?", {
      id,
      icon: <CloudUpload />,
      duration: Infinity,
      description: "Checks passed. Approve this demo to simulate publishing.",
      cancel: {
        label: "Cancel",
        onClick: () => toast.info("Deployment canceled", { id, icon: <CloudUpload /> }),
      },
      action: {
        label: "Approve",
        onClick: () => progress("Publishing preview…", 90, finish),
      },
    });
  }

  function finish() {
    toast.success("Preview published", {
      id,
      description: "Demo complete · Powered by Sonner SSR",
    });
  }

  progress("Building preview…", 30, () => progress("Running checks…", 65, review));
}

export function NotificationDemo() {
  return (
    <button
      type="button"
      className="cursor-pointer py-2 font-semibold underline underline-offset-4"
      onClick={runDemo}
    >
      Try a notification
    </button>
  );
}
