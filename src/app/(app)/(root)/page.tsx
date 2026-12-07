import "server-only";

import type { Metadata } from "next";
import Script from "next/script";

import dayjs from "dayjs";
import type { ProfilePage, WithContext } from "schema-dts";
import { SITE_INFO } from "@/config/site.config";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_INFO.url,
  },
};

import { About } from "@/app/(app)/(root)/_components/about";
import { Blog } from "@/app/(app)/(root)/_components/blog";
import { Educations } from "@/app/(app)/(root)/_components/educations";
import { Experiences } from "@/app/(app)/(root)/_components/experiences";
import { GitHubContributions } from "@/app/(app)/(root)/_components/github-contributions";
import { Overview } from "@/app/(app)/(root)/_components/overview";
import { ProfileHeader } from "@/app/(app)/(root)/_components/profile-header";
import { Projects } from "@/app/(app)/(root)/_components/projects";
import { Stats } from "@/app/(app)/(root)/_components/stats";
import { TeckStack } from "@/app/(app)/(root)/_components/teck-stack";
import { BandSeparator } from "@/components/shared/blueprint";
import { PROFILE } from "@/content/profile";

function getPageJsonLd(): WithContext<ProfilePage> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: dayjs(PROFILE.dateCreated).toISOString(),
    dateModified: dayjs(PROFILE.dateUpdated).toISOString(),
    mainEntity: {
      "@type": "Person",
      name: PROFILE.displayName,
      identifier: PROFILE.username,
      image: PROFILE.avatar,
    },
  };
}

export default function Page() {
  const profile = PROFILE;
  return (
    <>
      <Script type="application/ld+json">
        {JSON.stringify(getPageJsonLd()).replace(/</g, "\\u003c")}
      </Script>
      <ProfileHeader profile={profile} />
      <Stats profile={profile} />
      <BandSeparator />

      <Overview profile={profile} />
      <BandSeparator />

      {profile.sections.about && (
        <>
          <About profile={profile} />
          <BandSeparator />
        </>
      )}

      {profile.sections.projects && (
        <>
          <Projects profile={profile} />
          <BandSeparator />
        </>
      )}

      <Blog />
      <BandSeparator />

      <GitHubContributions />
      <BandSeparator />

      {profile.sections.techStack && (
        <>
          <TeckStack profile={profile} />
          <BandSeparator />
        </>
      )}

      {profile.sections.experiences && (
        <>
          <Experiences profile={profile} />
          <BandSeparator />
        </>
      )}

      {profile.sections.educations && (
        <>
          <Educations profile={profile} />
          <BandSeparator />
        </>
      )}
    </>
  );
}
