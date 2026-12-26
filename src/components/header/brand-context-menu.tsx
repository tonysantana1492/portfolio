"use client";

import Link from "next/link";

import { useTheme } from "next-themes";
import { CodeMark, getLogoSVG, Logo } from "@/components/header/logo";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { NoticeArt } from "@/components/ui/notice";
import { toast } from "@/components/ui/notifications";
import { copyText } from "@/lib/copy";

/** The header home link; right-click offers to copy the logo as SVG. */
export function BrandContextMenu() {
  const { resolvedTheme } = useTheme();

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Link
          href="/"
          prefetch={false}
          aria-label="tonysantana.dev home"
          className="flex items-center gap-2.5 text-foreground"
        >
          <CodeMark className="size-7.5" />
          <span className="font-mono text-muted-foreground text-xs max-sm:hidden">
            tonysantana.dev
          </span>
        </Link>
      </ContextMenuTrigger>

      <ContextMenuContent className="w-64">
        <ContextMenuItem
          onClick={() => {
            const svg = getLogoSVG(resolvedTheme === "light" ? "#000" : "#fff");
            copyText(svg);
            toast.success("Logo copied", {
              icon: (
                <NoticeArt status="success">
                  <Logo aria-hidden />
                </NoticeArt>
              ),
              description: "SVG, ready to paste.",
            });
          }}
        >
          <Logo />
          Copy Logo as SVG
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
