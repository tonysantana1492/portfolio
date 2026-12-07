"use client";

import { Children, isValidElement, useId, useState } from "react";

import { CopyButton } from "@/components/shared/copy-button";
import { cn } from "@/lib/utils";

export type CodeTab = {
  /** Shown in the title bar: the fence's `title`, or its language when it has none. */
  label: string;
  /** The language name shown as a badge when the label is a file name. */
  language?: string;
  icon?: React.ReactNode;
  /** The code as written, which the copy button copies. */
  raw: string;
};

/**
 * A code block drawn as a macOS window: traffic lights, the file name or language in the title
 * bar, a copy button, and tabs when one snippet is offered in several languages. The highlighted
 * code arrives as children (one per tab), already rendered by Shiki on the server.
 */
export function CodeWindow({
  tabs,
  children,
  className,
}: {
  tabs: CodeTab[];
  children: React.ReactNode;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  const bodies = Children.toArray(children).filter(isValidElement);
  const current = tabs[active] ?? tabs[0];
  const tabbed = tabs.length > 1;
  const showBadge = !tabbed && current?.language && current.language !== current.label;

  return (
    <div
      data-code-window
      className={cn(
        "not-prose my-7 overflow-hidden rounded-xl border border-edge bg-code",
        "shadow-[0_18px_40px_-24px_rgb(0_0_0/0.35)] dark:shadow-[0_24px_60px_-28px_rgb(0_0_0/0.9)]",
        className
      )}
    >
      <div
        className={cn(
          "grid h-10 items-center gap-2 border-edge border-b bg-foreground/[0.035] px-3 sm:grid-cols-[7.5rem_minmax(0,1fr)_7.5rem] sm:px-3.5",
          // Equal side columns keep a single title centered; tabs on a phone need the room instead.
          tabbed
            ? "grid-cols-[auto_minmax(0,1fr)_auto]"
            : "grid-cols-[3.25rem_minmax(0,1fr)_3.25rem]"
        )}
      >
        <div aria-hidden="true" className="flex gap-1.5 sm:gap-2">
          <span className="size-3 rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.18)]" />
          <span className="size-3 rounded-full bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.18)]" />
          <span className="size-3 rounded-full bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.18)]" />
        </div>

        {tabbed ? (
          <div
            role="tablist"
            aria-label="Language"
            className="justify-center-safe flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none]"
          >
            {tabs.map((tab, index) => (
              <button
                key={tab.label}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-selected={index === active}
                aria-controls={`${id}-panel-${index}`}
                onClick={() => setActive(index)}
                className={cn(
                  "flex h-7 shrink-0 items-center gap-1.5 rounded-md px-1.5 font-mono text-xs transition-colors sm:px-2.5 [&_svg]:size-3.5 max-sm:[&_svg]:hidden",
                  index === active
                    ? "bg-foreground/10 text-foreground"
                    : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex min-w-0 items-center justify-center gap-1.5 font-mono text-muted-foreground text-xs [&_svg]:size-3.5 [&_svg]:shrink-0">
            {current?.icon}
            <span className="truncate">{current?.label}</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-2">
          {showBadge && (
            <span className="hidden rounded-md border border-edge px-1.5 py-px font-mono text-[10px] text-muted-foreground uppercase tracking-wider sm:inline">
              {current.language}
            </span>
          )}
          <CopyButton
            value={current?.raw ?? ""}
            className="size-7 bg-transparent text-muted-foreground hover:bg-foreground/10 hover:text-foreground [&_svg]:size-3.5"
          />
        </div>
      </div>

      {tabbed
        ? bodies.map((body, index) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: bodies keep their order; the index is the tab.
              key={index}
              role="tabpanel"
              id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`}
              hidden={index !== active}
            >
              {body}
            </div>
          ))
        : bodies}
    </div>
  );
}
