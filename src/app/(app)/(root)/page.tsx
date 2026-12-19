import { Suspense } from "react";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Career, Education, Expertise } from "./_components/career";
import { GitHubContributionGraph } from "./_components/github-contributions/graph";
import { Projects } from "./_components/projects";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { PostList } from "@/app/(app)/(docs)/blog/[slug]/_components/post-list";
import { ExportButton } from "@/app/(app)/(docs)/resume/[slug]/_components/export-button";
import { SITE_INFO } from "@/config/site.config";
import { PROFILE as p } from "@/content/profile";
import { getPostIndex } from "@/services/blog";

export const metadata: Metadata = { alternates: { canonical: SITE_INFO.url } };
const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateCreated: p.dateCreated,
  dateModified: p.dateUpdated,
  mainEntity: {
    "@type": "Person",
    "@id": SITE_INFO.url + "/#person",
    name: p.displayName,
    jobTitle: p.jobTitle,
    url: SITE_INFO.url,
    image: SITE_INFO.url + p.avatar,
  },
};
const picks = [
  "pressjet-windowed-pagination",
  "ai-assistant-propose-review-undo",
  "offline-vehicle-release",
  "lets0-next-to-tanstack",
];

export default function Page() {
  const posts = getPostIndex();
  const selected = picks.flatMap((slug) => posts.filter((item) => item.slug === slug));
  const employer = p.sections.experiences?.items.find((x) => x.isCurrentEmployer);
  return (
    <div className="folio wrap">
      <script type="application/ld+json">
        {JSON.stringify(profileSchema).replace(/</g, "\\u003c")}
      </script>
      <header className="intro" id="overview">
        <div className="intro-copy">
          <div className="byline">
            <MapPin size={15} aria-hidden />
            {p.address}
            {employer && (
              <>
                <span aria-hidden>/</span>
                <a href={employer.website}>{employer.companyName} ↗</a>
              </>
            )}
          </div>
          <h1>
            {p.displayName}
            <span aria-hidden>.</span>
          </h1>
          <p className="role">{p.jobTitle}</p>
          <p className="lede">{p.introduction}</p>
          <div className="actions">
            <a className="primary-action" href="#projects">
              Selected work <ArrowDown size={17} aria-hidden />
            </a>
            <ExportButton
              className="quiet-action"
              fileName="Tony-Santana-Resume"
              slug="tony-santana"
              text="Download résumé"
              variant="ghost"
            />
          </div>
        </div>
        <div className="portrait">
          <Image unoptimized src={p.avatar} alt="Tony Santana" width={340} height={340} preload />
          <span aria-hidden />
        </div>
      </header>
      <section className="folio-section split" id="about">
        <div>
          <p className="kicker">Summary</p>
          <h2>Building software beyond the interface.</h2>
        </div>
        <div className="copy">
          {p.sections.about?.content?.split("\n\n").map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>
      <Projects />
      <Career />
      <Expertise />
      <section className="folio-section" id="blog">
        <div className="section-line">
          <h2>Technical writing</h2>
          <Link className="text-link" href="/blog">
            All {posts.length} articles <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
        <PostList posts={selected} />
      </section>
      <section id="github-contributions" className="folio-section split">
        <h2>GitHub activity</h2>
        <div className="min-w-0">
          <Suspense fallback={<div className="h-36" />}>
            <GitHubContributionGraph />
          </Suspense>
          <div className="text-links">
            <a href={`https://github.com/${p.githubUserName}`}>@{p.githubUserName} ↗</a>
            <a href="https://github.com/tonysantana1492/pressjet">PressJet source ↗</a>
            <a id="tonysantana.dev" href="https://github.com/tonysantana1492/portfolio">
              Portfolio source ↗
            </a>
          </div>
        </div>
      </section>
      <Education />
    </div>
  );
}
