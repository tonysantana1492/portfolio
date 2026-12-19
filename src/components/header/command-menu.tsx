"use client";
import { useEffect, useState } from "react";

import dynamic from "next/dynamic";

import { CommandMenuKbd } from "./command-menu-kbd";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SearchPost } from "@/types/post";

const SearchDialog = dynamic(() => import("./search-dialog"));
export function CommandMenu({ posts }: { posts: SearchPost[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const abortController = new AbortController();
    const { signal } = abortController;

    document.addEventListener(
      "keydown",
      (e: KeyboardEvent) => {
        if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
          if (
            (e.target instanceof HTMLElement && e.target.isContentEditable) ||
            e.target instanceof HTMLInputElement ||
            e.target instanceof HTMLTextAreaElement ||
            e.target instanceof HTMLSelectElement
          ) {
            return;
          }

          e.preventDefault();
          setOpen((open) => !open);
        }
      },
      { signal }
    );

    return () => abortController.abort();
  }, []);

  return (
    <>
      <Button
        variant="secondary"
        className={cn(
          "bp-btn h-8 select-none gap-1.5 rounded-full bg-surface pr-1.5 pl-2.5 text-muted-foreground hover:bg-surface",
          // On phones only the icon shows, so the pill becomes a circle with the icon centered.
          "max-sm:w-8 max-sm:justify-center max-sm:px-0",
          "shadow-[inset_0_0_0_1px] shadow-edge"
        )}
        aria-label="Search"
        onClick={() => setOpen(true)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M10.278 11.514a5.824 5.824 0 1 1 1.235-1.235l3.209 3.208A.875.875 0 0 1 14.111 15a.875.875 0 0 1-.624-.278l-3.209-3.208Zm.623-4.69a4.077 4.077 0 1 1-8.154 0 4.077 4.077 0 0 1 8.154 0Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>

        <span className="font-medium font-sans text-sm/4 max-sm:hidden">Search</span>

        <CommandMenuKbd
          aria-hidden="true"
          className="hidden tracking-wider sm:in-[.os-macos_&]:flex"
        >
          ⌘K
        </CommandMenuKbd>
        <CommandMenuKbd aria-hidden="true" className="hidden sm:not-[.os-macos_&]:flex">
          Ctrl K
        </CommandMenuKbd>
      </Button>

      {open && <SearchDialog posts={posts} setOpen={setOpen} />}
    </>
  );
}
