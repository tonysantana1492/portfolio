"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

export function PostKeyboardShortcuts({
  basePath,
  previous,
  next,
}: {
  basePath: string;
  previous?: string;
  next?: string;
}) {
  const router = useRouter();

  const navigate = (post?: string) => {
    if (post) {
      router.push(`${basePath}/${post}`);
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation >
  useEffect(() => {
    const abortController = new AbortController();
    const { signal } = abortController;

    document.addEventListener(
      "keydown",
      (e: KeyboardEvent) => {
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.altKey ||
          e.ctrlKey ||
          e.shiftKey ||
          (e.target instanceof Element &&
            e.target.closest('[tabindex="0"],dialog,[role="dialog"],[role="menu"]'))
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

          e.preventDefault();

          if (e.key === "ArrowRight") {
            navigate(next);
          } else {
            navigate(previous);
          }
        }
      },
      { signal }
    );

    return () => abortController.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
