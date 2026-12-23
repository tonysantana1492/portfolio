"use client";

import type { DemoAnswer, DemoDecision } from "@/app/api/notification-demo/route";
import { NoticeArt, NoticeCredit, NoticeGlow, NoticeProgress } from "@/components/ui/notice";
import { toast } from "@/components/ui/notifications";
import { copyText } from "@/lib/copy";

const id = "approval-demo";
const LOGO = "/images/projects/sonner-ssr.svg";
const WEBSITE = "https://tonysantana1492.github.io/sonner-ssr/";

const credit = <NoticeCredit>Sonner SSR · Demo</NoticeCredit>;

/** Counts the demos, so a late answer never replaces a newer question. */
let run = 0;

function ask() {
  run++;
  toast("Publish the preview?", {
    id,
    icon: <NoticeArt src={LOGO} status="question" />,
    duration: Infinity,
    closeButton: true,
    description: (
      <>
        Your answer goes to the server, and its reply updates this card.
        {credit}
      </>
    ),
    cancel: { label: "Reject", onClick: () => void answer("reject") },
    action: { label: "Approve", onClick: () => void answer("approve") },
  });
}

async function answer(decision: DemoDecision) {
  const current = run;
  toast.loading(decision === "approve" ? "Publishing the preview" : "Sending your answer", {
    id,
    icon: <NoticeArt src={LOGO} status="busy" />,
    action: undefined,
    cancel: undefined,
    closeButton: false,
    description: (
      <>
        The server is working on it.
        <NoticeProgress label="Waiting for the server" />
        {credit}
      </>
    ),
  });

  try {
    // Keep the working state readable when the server answers in a few milliseconds.
    const [response] = await Promise.all([
      fetch("/api/notification-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decision }),
        signal: AbortSignal.timeout(10000),
      }),
      new Promise((done) => setTimeout(done, 900)),
    ]);
    if (!response.ok) throw new Error(`The demo answered ${response.status}.`);
    const result = (await response.json()) as DemoAnswer;
    if (current === run) show(result);
  } catch (error) {
    if (current !== run) return;
    console.error("Notification demo failed", error);
    toast.error("The server didn’t answer", {
      id,
      icon: <NoticeArt src={LOGO} status="error" />,
      closeButton: true,
      description: "Check your connection and try again.",
      action: { label: "Try again", onClick: () => void answer(decision) },
    });
  }
}

function show({ published, title, description }: DemoAnswer) {
  if (!published) {
    toast(title, {
      id,
      icon: <NoticeArt src={LOGO} status="neutral" />,
      duration: 6000,
      closeButton: true,
      description: (
        <>
          {description}
          {credit}
        </>
      ),
    });
    return;
  }

  const live = (copied: boolean) =>
    toast.success(title, {
      id,
      icon: <NoticeArt src={LOGO} status="success" />,
      duration: 12000,
      closeButton: true,
      description: (
        <>
          {description}
          {credit}
          <NoticeGlow />
        </>
      ),
      cancel: {
        label: copied ? "Copied" : "Copy install",
        onClick: (event) => {
          event.preventDefault();
          void copyText("npm install sonner-ssr");
          live(true);
        },
      },
      action: {
        label: "See the project",
        onClick: () => window.open(WEBSITE, "_blank", "noopener,noreferrer"),
      },
    });
  live(false);
}

export function NotificationDemo() {
  return (
    <button
      type="button"
      className="cursor-pointer py-2 font-semibold underline underline-offset-4"
      onClick={ask}
    >
      Try a notification
    </button>
  );
}
