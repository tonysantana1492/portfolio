import type React from "react";

import Link from "next/link";

import type { SerializableNavItem } from "@/config/site.config";
import { cn } from "@/lib/utils";

export function Nav({
  items,
  activeId,
  className,
}: {
  items: SerializableNavItem[];
  activeId?: string | null;
  className?: string;
}) {
  return (
    <nav className={cn("flex items-center gap-1", className)}>
      {items.map(({ title, href }) => {
        const active = activeId === href || (href !== "/" && activeId?.startsWith(href));

        return (
          <NavItem
            key={href}
            href={href}
            active={active}
            aria-current={active ? "page" : undefined}
          >
            {title}
          </NavItem>
        );
      })}
    </nav>
  );
}

export function NavItem({
  active,
  ...props
}: React.ComponentProps<typeof Link> & {
  active?: boolean;
}) {
  return (
    <Link
      className={cn(
        "rounded-full px-2.5 py-1.5 font-medium text-muted-foreground text-sm transition-colors duration-300 hover:text-foreground",
        active && "bg-accent text-foreground"
      )}
      {...props}
    />
  );
}
