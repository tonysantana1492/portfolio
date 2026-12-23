import Image from "next/image";

import { Check, Link2, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Bare glyphs: the badge is already a circle, so Lucide's enclosed versions would double it. */
function Glyph({ d, ...props }: React.ComponentProps<"svg"> & { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d={d} />
    </svg>
  );
}

const Question = (props: React.ComponentProps<"svg">) => (
  <Glyph d="M8 8a4 4 0 1 1 6 3.5c-1.3.8-2 1.5-2 3M12 20h.01" {...props} />
);
const Exclamation = (props: React.ComponentProps<"svg">) => (
  <Glyph d="M12 4v10M12 20h.01" {...props} />
);

const BADGES = {
  success: Check,
  link: Link2,
  question: Question,
  error: Exclamation,
  neutral: X,
  busy: null,
} as const;

export type NoticeStatus = keyof typeof BADGES;

/** The artwork of a notification with its current status at the corner. */
export function NoticeArt({
  src,
  status,
  cover = false,
  children,
}: {
  src?: string;
  status: NoticeStatus;
  cover?: boolean;
  children?: React.ReactNode;
}) {
  const Badge = BADGES[status];
  return (
    <span className="notice-art">
      {src ? (
        <Image
          src={src}
          alt=""
          width={cover ? 160 : 44}
          height={cover ? 84 : 44}
          unoptimized={src.endsWith(".svg")}
          className={cn("notice-image", cover && "notice-cover")}
        />
      ) : (
        <span className="notice-mark">{children}</span>
      )}
      <span className="notice-badge" data-status={status}>
        {Badge && <Badge strokeWidth={3} />}
      </span>
    </span>
  );
}

export function NoticeProgress({ label }: { label: string }) {
  return <progress className="notice-progress" aria-label={label} />;
}

export function NoticeCredit({ children = "Sonner SSR" }: { children?: React.ReactNode }) {
  return <span className="notice-credit">{children}</span>;
}

/** A single sweep of light around the card when an important task finishes. */
export function NoticeGlow() {
  return <span className="notice-glow" aria-hidden="true" />;
}
