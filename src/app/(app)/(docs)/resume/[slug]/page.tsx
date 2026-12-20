import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";

import dayjs from "dayjs";
import { ArrowLeftIcon } from "lucide-react";
import type { ProfilePage as PageSchema, WithContext } from "schema-dts";
import { ExportButton } from "@/app/(app)/(docs)/resume/[slug]/_components/export-button";
import { ResumeContacts } from "@/app/(app)/(docs)/resume/[slug]/_components/resume-contacts";
import { Educations } from "@/app/(app)/(root)/_components/educations";
import { Experiences } from "@/app/(app)/(root)/_components/experiences";
import { TeckStack } from "@/app/(app)/(root)/_components/teck-stack";
import { LLMCopyButton } from "@/components/ai/page-actions";
import { LogoConstruction } from "@/components/header/logo";
import { BandSeparator, Eyebrow, Row, SectionHeader } from "@/components/shared/blueprint";
import { SITE_INFO } from "@/config/site.config";
import {
  CAREER_IMPACT,
  PROFILE,
  resumeProjects,
  resumeSummary,
  softwareYears,
} from "@/content/profile";
import { type Cv, getAllCVs, getCvBySlug } from "@/services/resume";

export async function generateStaticParams() {
  const cvs = getAllCVs();
  return cvs.map((cv) => ({
    slug: cv.slug,
  }));
}

function getCvUrl(cv: Cv) {
  return `/resume/${cv.slug}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const cv = getCvBySlug(slug);

  if (!cv) {
    return notFound();
  }

  const { title, description, image, createdAt, updatedAt } = cv.metadata;

  const cvUrl = getCvUrl(cv);
  const ogImage = image || `/og/simple?title=${encodeURIComponent(title)}`;

  return {
    title: "Resume",
    description,
    alternates: {
      canonical: cvUrl,
    },
    openGraph: {
      url: cvUrl,
      type: "article",
      publishedTime: dayjs(createdAt).toISOString(),
      modifiedTime: dayjs(updatedAt).toISOString(),
      images: {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImage],
    },
  };
}

function getPageJsonLd(cv: Cv): WithContext<PageSchema> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    headline: cv.metadata.title,
    description: cv.metadata.description,
    image: cv.metadata.image || `/og/simple?title=${encodeURIComponent(cv.metadata.title)}`,
    url: `${SITE_INFO.url}${getCvUrl(cv)}`,
    datePublished: dayjs(cv.metadata.createdAt).toISOString(),
    dateModified: dayjs(cv.metadata.updatedAt).toISOString(),
    mainEntity: {
      "@type": "Person",
      name: PROFILE.displayName,
      identifier: PROFILE.username,
      image: new URL(PROFILE.avatar, SITE_INFO.url).href,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const cv = getCvBySlug(slug);

  if (!cv) {
    notFound();
  }

  const profile = PROFILE;
  const projects = resumeProjects(profile);

  const facts = [
    {
      value: (
        <>
          {softwareYears(profile)}
          <span className="text-brand">+</span>
        </>
      ),
      label: "years in software engineering",
    },
    CAREER_IMPACT.deployment,
    CAREER_IMPACT.clinicalAI,
    { value: "B.Eng.", label: "telecommunications" },
  ];

  return (
    <>
      <Script type="application/ld+json">
        {JSON.stringify(getPageJsonLd(cv)).replace(/</g, "\\u003c")}
      </Script>

      <Row innerClassName="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <Link
          href="/"
          className="bp-link inline-flex h-9 items-center gap-2 rounded-full px-2.5 font-medium text-muted-foreground text-sm"
        >
          <ArrowLeftIcon className="size-4" />
          Home
        </Link>
        <div className="flex items-center gap-1.5">
          <LLMCopyButton variant="pill" markdownUrl={`${getCvUrl(cv)}.mdx`} />
          <ExportButton
            slug={slug}
            fileName={cv.metadata.title}
            text="Download PDF"
            className="bp-btn h-9 rounded-full bg-brand px-4 font-semibold text-brand-foreground shadow-[0_8px_24px_-10px] shadow-brand hover:bg-brand"
          />
        </div>
      </Row>

      <Row innerClassName="flex flex-wrap">
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-3.5 px-6 pt-8 pb-6.5">
          <Eyebrow className="bp-rise text-brand text-xs">Résumé</Eyebrow>
          <h1
            className="bp-rise font-semibold text-5xl leading-[52px] tracking-[-0.03em]"
            style={{ animationDelay: "0.06s" }}
          >
            {profile.displayName}
          </h1>
          <p
            className="bp-rise text-foreground/85 text-lg leading-7"
            style={{ animationDelay: "0.12s" }}
          >
            {profile.jobTitle}
          </p>
          <div className="bp-rise" style={{ animationDelay: "0.18s" }}>
            <ResumeContacts
              address={profile.address}
              email={profile.email}
              phoneNumber={profile.phoneNumber}
            />
          </div>
        </div>
        <div className="flex flex-[1_1_220px] items-center justify-center border-edge border-l bg-dots p-4 [background-size:12px_12px] max-sm:hidden">
          <LogoConstruction className="size-47.5" />
        </div>
      </Row>

      <Row innerClassName="grid grid-cols-4 max-sm:grid-cols-2">
        {facts.map(({ value, label }) => (
          <div key={label} className="px-4 py-3.5 shadow-[1px_0_0,0_1px_0] shadow-edge">
            <div className="font-semibold text-2xl leading-7.5">{value}</div>
            <div className="font-mono text-muted-foreground text-xs">{label}</div>
          </div>
        ))}
      </Row>
      <BandSeparator />

      {profile.sections.about && (
        <>
          <SectionHeader index="01" title="Summary" id="summary" />
          <Row innerClassName="px-4 py-4 text-sm leading-6">
            <p>{resumeSummary(profile)}</p>
          </Row>
          <BandSeparator />
        </>
      )}

      {profile.sections.experiences && (
        <>
          <Experiences profile={profile} index="02" variant="resume" />
          <BandSeparator />
        </>
      )}

      {projects.length > 0 && (
        <>
          <SectionHeader index="03" title="Selected Projects" id="selected-projects" />
          {projects.map((project) => (
            <Row key={project.id} innerClassName="px-4 py-4 text-sm leading-6">
              <h3>
                <Link
                  className="font-semibold text-brand underline-offset-4 hover:underline"
                  href={project.link}
                >
                  {project.title} ↗
                </Link>
              </h3>
              <p>{project.resumeHighlights?.join(" ")}</p>
            </Row>
          ))}
          <BandSeparator />
        </>
      )}
      {profile.sections.techStack && (
        <>
          <TeckStack profile={profile} index={projects.length ? "04" : "03"} compact />
          <BandSeparator />
        </>
      )}

      {profile.sections.educations && (
        <>
          <Educations profile={profile} index={projects.length ? "05" : "04"} detailed />
          <BandSeparator />
        </>
      )}
      {profile.resume.credentials.length > 0 && (
        <>
          <SectionHeader
            index={projects.length ? "06" : "05"}
            title="Certifications"
            id="certifications"
          />
          <Row innerClassName="px-4 py-4 text-sm leading-6">
            {profile.resume.credentials.map(({ name, url }) => (
              <p key={name}>{url ? <Link href={url}>{name}</Link> : name}</p>
            ))}
          </Row>
          <BandSeparator />
        </>
      )}
    </>
  );
}
