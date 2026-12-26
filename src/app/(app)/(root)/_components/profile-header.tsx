import "server-only";

import { DesktopContactCode, SpotlightBand } from "./hero-client";
import { MailIcon } from "lucide-react";
import { ExportButton } from "@/app/(app)/(docs)/resume/[slug]/_components/export-button";
import { Row } from "@/components/shared/blueprint";
import { SITE_INFO } from "@/config/site.config";
import { CAREER_START_YEAR, type IProfile } from "@/content/profile";
import { decodeEmail } from "@/lib/string";
import { generateVCard } from "@/lib/v-card";

// vcard-creator stamps the revision date. Cache it with the static profile.
async function contactDownloadUrl() {
  "use cache";
  return `data:text/vcard;charset=utf-8;base64,${Buffer.from(generateVCard()).toString("base64")}`;
}

export async function ProfileHeader({ profile }: { profile: IProfile }) {
  const avatarSrcSet = `/images/generated/avatar-160.webp 160w, /images/generated/avatar-320.webp 320w, ${profile.avatar} 400w`;
  return (
    <Row innerClassName="flex max-sm:flex-col">
      <div className="shrink-0 self-center border-edge p-3.5 max-sm:flex max-sm:w-full max-sm:justify-center max-sm:border-b max-sm:py-6 sm:border-r">
        <div className="relative flex size-44 items-center justify-center">
          <svg viewBox="0 0 176 176" className="absolute inset-0 size-44" aria-hidden="true">
            <circle
              cx="88"
              cy="88"
              r="86"
              fill="none"
              className="stroke-brand"
              strokeWidth="1.5"
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
            <circle cx="88" cy="2" r="3" className="fill-brand" />
          </svg>
          <link
            rel="preload"
            as="image"
            imageSrcSet={avatarSrcSet}
            imageSizes="156px"
            fetchPriority="high"
          />
          <img
            className="size-39 select-none rounded-full object-cover shadow-[0_0_0_1px_var(--color-border),0_20px_50px_-20px_var(--color-brand)]"
            alt={`${profile.displayName}'s avatar`}
            src="/images/generated/avatar-160.webp"
            srcSet={avatarSrcSet}
            sizes="156px"
            width={156}
            height={156}
            fetchPriority="high"
            loading="eager"
            decoding="sync"
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <SpotlightBand className="flex min-h-26 grow justify-between gap-3 px-4 py-3 max-sm:min-h-17">
          <div className="flex flex-col justify-between font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
            <span>{profile.address} · 25.76° N, 80.19° W</span>
            <span>Working in technology since {CAREER_START_YEAR}</span>
          </div>
          <DesktopContactCode
            vcardUrl={`${SITE_INFO.url}/vcard`}
            firstName={profile.firstName}
            lastName={profile.lastName}
            vcfDataHref={await contactDownloadUrl()}
          />
        </SpotlightBand>

        <div className="border-edge border-t">
          <div className="flex flex-wrap items-center justify-between gap-3 py-2 pr-3 pl-4">
            <h1 className="font-semibold text-[44px] leading-[52px] tracking-[-0.025em] max-sm:text-[34px] max-sm:leading-10">
              {profile.displayName}
            </h1>
            <div className="flex flex-wrap gap-2">
              <ExportButton
                slug={profile.resume.slug}
                fileName={profile.displayName}
                text="Download Resume"
                className="bp-btn h-9 rounded-full bg-brand px-4 font-semibold text-brand-foreground shadow-[0_8px_24px_-10px] shadow-brand hover:bg-brand"
              />
              <GetInTouchButton email={profile.email} />
            </div>
          </div>

          <div className="flex items-center gap-2 border-edge border-t px-4 py-2 font-mono text-muted-foreground text-sm">
            <span aria-hidden className="text-brand">
              &gt;
            </span>
            <span className="text-balance font-medium text-foreground">{profile.jobTitle}</span>
          </div>
          <p className="px-4 pb-3 text-muted-foreground text-sm leading-6">
            I build AI products for healthcare and{" "}
            <a
              className="font-medium text-brand underline underline-offset-4"
              href="/blog/building-a-native-pdf-engine"
            >
              PressJet
            </a>
            , a PDF engine in Rust.{" "}
            <a
              href="#projects"
              className="whitespace-nowrap text-brand underline underline-offset-4"
            >
              Explore projects ↓
            </a>
          </p>
        </div>
      </div>
    </Row>
  );
}

function GetInTouchButton({ email }: { email: string }) {
  return (
    <a
      href={`mailto:${decodeEmail(email)}`}
      className="bp-btn inline-flex h-9 items-center gap-2 rounded-full bg-surface px-4 font-medium text-foreground text-sm shadow-[inset_0_0_0_1px] shadow-border"
    >
      <MailIcon className="size-4" />
      Get in touch
    </a>
  );
}
