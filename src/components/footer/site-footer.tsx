import { RssIcon } from "lucide-react";
import { FooterEmailButton } from "@/components/footer/footer-email-button";
import { LogoConstruction } from "@/components/header/logo";
import { SITE_INFO } from "@/config/site.config";
import type { IProfile } from "@/content/profile";
import { cn } from "@/lib/utils";

export function SiteFooter({
  profile,
  className,
}: React.ComponentProps<"footer"> & { profile: IProfile }) {
  const github = profile.sections.socialLinks?.items.find((item) => item.title === "GitHub");

  return (
    <footer className={cn(className, "max-w-screen overflow-x-clip px-2")}>
      <div className="screen-line-before mx-auto flex flex-col items-center gap-4 border-edge border-x bg-background px-4 pt-7 pb-5 text-center md:max-w-3xl">
        <p className="text-balance font-semibold text-[22px] leading-[30px] tracking-[-0.015em]">
          Have something to build? Let’s talk.
        </p>

        <FooterEmailButton email={profile.email} />

        <p className="mt-2 text-balance font-mono text-[13px] text-muted-foreground">
          Built by{" "}
          <a
            className="text-foreground underline decoration-brand underline-offset-4"
            href={github?.href}
            target="_blank"
            rel="noopener"
          >
            {github?.description}
          </a>
          . The source code is available on{" "}
          <a
            className="text-foreground underline decoration-brand underline-offset-4"
            href={`https://github.com/${profile.githubUserName}`}
            target="_blank"
            rel="noopener"
          >
            GitHub
          </a>
          .
        </p>
      </div>

      <div className="screen-line-before screen-line-after flex w-full bg-hatch before:z-1 after:z-1">
        <div className="mx-auto flex h-8.5 items-center justify-center gap-3 border-edge border-x bg-background px-4 font-medium font-mono text-xs">
          <a
            className="text-muted-foreground hover:text-foreground"
            href={`${SITE_INFO.url}/llms.txt`}
            target="_blank"
            rel="noopener noreferrer"
          >
            llms.txt
          </a>
          <Separator />
          <a
            className="text-muted-foreground hover:text-foreground"
            href={`${SITE_INFO.url}/sitemap.xml`}
            target="_blank"
            rel="noopener noreferrer"
          >
            sitemap.xml
          </a>
          <Separator />
          <a
            className="flex items-center text-muted-foreground transition-colors hover:text-foreground"
            href={`${SITE_INFO.url}/blog/rss`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <RssIcon className="size-4" />
            <span className="sr-only">RSS</span>
          </a>
        </div>
      </div>

      <div className="mx-auto flex flex-col items-center border-edge border-x bg-dots px-4 pt-6 pb-7 [background-size:16px_16px] md:max-w-3xl">
        <LogoConstruction withName className="block h-auto w-full max-w-140" />
      </div>

      <div className="pb-[env(safe-area-inset-bottom,0px)]" />
    </footer>
  );
}

function Separator() {
  return <div className="flex h-4 w-px bg-border" />;
}
