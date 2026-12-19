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
      "@id": `${SITE_INFO.url}/#person`,
      jobTitle: PROFILE.jobTitle,
      url: SITE_INFO.url,
      identifier: PROFILE.username,
      image: new URL(PROFILE.avatar, SITE_INFO.url).href,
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
      <Script id="pressjet-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "PressJet",
          applicationCategory: "DeveloperApplication",
          url: "https://pressjet.dev/",
          author: { "@id": `${SITE_INFO.url}/#person` },
        })}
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

      {profile.sections.experiences && (
        <>
          <Experiences profile={profile} index="03" />
          <BandSeparator />
        </>
      )}

      <Blog index="04" />
      <BandSeparator />

      {profile.sections.educations && (
        <>
          <Educations profile={profile} index="05" />
          <BandSeparator />
        </>
      )}

      <GitHubContributions index="06" />
      <BandSeparator />
    </>
  );
}
