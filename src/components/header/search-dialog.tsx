"use client";

import React, { useCallback, useMemo } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { CommandMenuKbd } from "./command-menu-kbd";
import { useCommandState } from "cmdk";
import type { LucideProps } from "lucide-react";
import { CornerDownLeftIcon, MoonStarIcon, SunIcon, TextIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Logo } from "@/components/header/logo";
import { Icons } from "@/components/shared/icons";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Separator } from "@/components/ui/separator";
import {
  type CommandLinkItem,
  MAIN_NAV,
  PORTFOLIO_LINKS,
  SOCIAL_LINK_ITEMS,
} from "@/config/site.config";
import type { Post } from "@/types/post";
export default function SearchDialog({
  posts,
  setOpen,
}: {
  posts: Post[];
  setOpen: (open: boolean) => void;
}) {
  const router = useRouter();
  const { setTheme } = useTheme();
  const handleOpenLink = useCallback(
    (href: string, openInNewTab = false) => {
      setOpen(false);

      if (openInNewTab) {
        window.open(href, "_blank", "noopener");
      } else {
        router.push(href);
      }
    },
    [router, setOpen]
  );

  const handleThemeChange = useCallback(
    (theme: "light" | "dark" | "system") => {
      setOpen(false);
      setTheme(theme);
    },
    [setTheme, setOpen]
  );

  const { blogLinks } = useMemo(
    () => ({
      blogLinks: posts
        .filter((post) => post.metadata?.category !== "components")
        .map(postToCommandLinkItem),
    }),
    [posts]
  );

  return (
    <CommandDialog open onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />

      <CommandList className="min-h-80">
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandLinkGroup heading="Menu" links={MAIN_NAV} onLinkSelect={handleOpenLink} />

        <CommandSeparator />

        <CommandLinkGroup
          heading="Portfolio"
          links={PORTFOLIO_LINKS}
          onLinkSelect={handleOpenLink}
        />

        <CommandSeparator />

        <CommandLinkGroup
          heading="Blog"
          links={blogLinks}
          fallbackIcon={TextIcon}
          onLinkSelect={handleOpenLink}
        />

        <CommandSeparator />

        <CommandLinkGroup
          heading="Social Links"
          links={SOCIAL_LINK_ITEMS}
          onLinkSelect={handleOpenLink}
        />

        <CommandSeparator />

        <CommandGroup heading="Theme">
          <CommandItem keywords={["theme"]} onSelect={() => handleThemeChange("light")}>
            <SunIcon />
            Light
          </CommandItem>
          <CommandItem keywords={["theme"]} onSelect={() => handleThemeChange("dark")}>
            <MoonStarIcon />
            Dark
          </CommandItem>
          <CommandItem keywords={["theme"]} onSelect={() => handleThemeChange("system")}>
            <Icons.contrast />
            Auto
          </CommandItem>
        </CommandGroup>
      </CommandList>

      <CommandMenuFooter />
    </CommandDialog>
  );
}
function CommandLinkGroup({
  heading,
  links,
  fallbackIcon,
  onLinkSelect,
}: {
  heading: string;
  links: CommandLinkItem[];
  fallbackIcon?: React.ComponentType<LucideProps>;
  onLinkSelect: (href: string, openInNewTab?: boolean) => void;
}) {
  return (
    <CommandGroup heading={heading}>
      {links.map((link) => {
        const Icon = link?.icon ?? fallbackIcon ?? React.Fragment;

        return (
          <CommandItem
            key={link.href}
            keywords={link.keywords}
            onSelect={() => onLinkSelect(link.href, link.openInNewTab)}
          >
            {link?.iconImage ? (
              <Image
                className="rounded-sm"
                src={link.iconImage}
                alt={link.title}
                width={16}
                height={16}
                unoptimized
              />
            ) : (
              <Icon />
            )}
            {link.title}
          </CommandItem>
        );
      })}
    </CommandGroup>
  );
}

type CommandKind = "command" | "page" | "link";

type CommandMetaMap = Map<
  string,
  {
    commandKind: CommandKind;
  }
>;

function buildCommandMetaMap() {
  const commandMetaMap: CommandMetaMap = new Map();

  commandMetaMap.set("Download vCard", { commandKind: "command" });

  commandMetaMap.set("Light", { commandKind: "command" });
  commandMetaMap.set("Dark", { commandKind: "command" });
  commandMetaMap.set("Auto", { commandKind: "command" });

  commandMetaMap.set("Copy Mark as SVG", {
    commandKind: "command",
  });
  commandMetaMap.set("Copy Logotype as SVG", {
    commandKind: "command",
  });
  commandMetaMap.set("Download Brand Assets", {
    commandKind: "command",
  });

  SOCIAL_LINK_ITEMS.forEach((item) => {
    commandMetaMap.set(item.title, {
      commandKind: "link",
    });
  });

  return commandMetaMap;
}

const COMMAND_META_MAP = buildCommandMetaMap();

const ENTER_ACTION_LABELS: Record<CommandKind, string> = {
  command: "Run Command",
  page: "Go to Page",
  link: "Open Link",
};

function CommandMenuFooter() {
  const selectedCommandKind = useCommandState(
    (state) => COMMAND_META_MAP.get(state.value)?.commandKind ?? "page"
  );

  return (
    <>
      <div className="flex h-10" />

      <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-between gap-2 border-t bg-zinc-100/30 px-4 font-medium text-xs dark:bg-zinc-800/30">
        <Logo className="size-6 text-muted-foreground" aria-hidden />

        <div className="flex shrink-0 items-center gap-2">
          <span>{ENTER_ACTION_LABELS[selectedCommandKind]}</span>
          <CommandMenuKbd>
            <CornerDownLeftIcon />
          </CommandMenuKbd>
          <Separator orientation="vertical" className="data-[orientation=vertical]:h-4" />
          <span className="text-muted-foreground">Exit</span>
          <CommandMenuKbd>Esc</CommandMenuKbd>
        </div>
      </div>
    </>
  );
}

function postToCommandLinkItem(post: Post): CommandLinkItem {
  const isComponent = post.metadata?.category === "components";

  return {
    title: post.metadata.title,
    href: isComponent ? `/components/${post.slug}` : `/blog/${post.slug}`,
    keywords: post.metadata.tags,
  };
}
