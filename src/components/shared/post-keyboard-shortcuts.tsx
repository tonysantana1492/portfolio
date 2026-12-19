"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

type Post = { slug: string };

export function PostKeyboardShortcuts({
  basePath,
  previous,
  next,
}: {
  basePath: string;
  previous: Post | null;
  next: Post | null;
}) {
  const router = useRouter();

  useEffect(() => {
    const abortController = new AbortController();
    const { signal } = abortController;

    document.addEventListener(
      "keydown",
      (e: KeyboardEvent) => {
        if (
          e.defaultPrevented ||
          e.altKey ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          document.querySelector('[role="dialog"][data-state="open"]')
        )
          return;
        if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
          if (
            (e.target instanceof HTMLElement && e.target.isContentEditable) ||
            e.target instanceof HTMLInputElement ||
            e.target instanceof HTMLTextAreaElement ||
            e.target instanceof HTMLSelectElement
          ) {
            return;
          }

          const target = e.key === "ArrowRight" ? next : previous;
          if (target) {
            e.preventDefault();
            router.push(`${basePath}/${target.slug}`);
          }
        }
      },
      { signal }
    );

    return () => abortController.abort();
  }, [router, basePath, previous, next]);

  return null;
}
