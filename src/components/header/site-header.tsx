import { BrandContextMenu } from "@/components/header/brand-context-menu";
import { CommandMenu } from "@/components/header/command-menu";
import { DesktopNav } from "@/components/header/desktop-nav";
import { MobileNav } from "@/components/header/mobile-nav";
import { NavItemGitHub } from "@/components/header/nav-item-github";
import { MAIN_NAV } from "@/config/site.config";
import type { IProfile } from "@/content/profile";
import { getPostIndex } from "@/services/blog";
import { ToggleTheme } from "@/theme/toggle-theme";

export function SiteHeader({ profile }: { profile: IProfile }) {
  const posts = getPostIndex().map(({ slug, metadata: { title, category, tags } }) => ({
    slug,
    metadata: { title, category, tags },
  }));

  // Create serializable nav items for client components (exclude icon property)
  const navItems = MAIN_NAV.map(({ title, href }) => ({ title, href }));

  return (
    <header className="masthead">
      <div className="wrap mast-inner" data-header-container>
        <BrandContextMenu />

        <div className="flex-1" />

        <DesktopNav items={navItems} />

        <div className="flex items-center gap-1">
          <CommandMenu posts={posts} />
          <NavItemGitHub profile={profile} />
          <ToggleTheme />
          <MobileNav className="md:hidden" items={navItems} />
        </div>
      </div>
    </header>
  );
}
