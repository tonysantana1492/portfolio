import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ExportButton } from "./_components/export-button";
import { ResumeContacts } from "./_components/resume-contacts";
import { Career, Education } from "@/app/(app)/(root)/_components/career";
import { LLMCopyButton } from "@/components/ai/page-actions";
import { PROFILE as profile } from "@/content/profile";
import { resumeSkills, resumeSummary } from "@/lib/resume";
import { getAllCVs, getCvBySlug } from "@/services/resume";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return getAllCVs().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cv = getCvBySlug(slug);
  if (!cv) notFound();
  const url = `/resume/${slug}`;
  return {
    title: "Résumé",
    description: profile.bio,
    alternates: { canonical: url },
    openGraph: {
      title: cv.metadata.title,
      description: profile.bio,
      url,
      images: [profile.ogImage],
    },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getCvBySlug(slug)) notFound();
  return (
    <div className="wrap folio resume-page">
      <header>
        <div className="section-line">
          <p className="kicker">Résumé</p>
          <div className="actions">
            <LLMCopyButton variant="pill" markdownUrl={`/resume/${slug}.mdx`} />
            <ExportButton
              slug={slug}
              fileName="Tony-Santana-Resume"
              className="primary-action"
              text="Download PDF"
            />
          </div>
        </div>
        <h1>{profile.displayName}</h1>
        <p className="role">{profile.jobTitle}</p>
        <ResumeContacts
          address={profile.address}
          email={profile.email}
          phoneNumber={profile.phoneNumber}
        />
        <p className="lede">{resumeSummary}</p>
      </header>
      <Career />
      <section id="projects" className="folio-section">
        <h2>Selected projects</h2>
        {profile.sections.projects?.items.map((item) => (
          <div key={item.id} className="split company">
            <h3>
              <Link href={`/#${item.id}`}>{item.title} ↗</Link>
            </h3>
            <div className="copy">
              {item.status && <span className="date">{item.status}</span>}
              <p>{item.resumeText}</p>
              {item.id === "pressjet" && <p>{item.evidence}</p>}
            </div>
          </div>
        ))}
      </section>
      <section className="folio-section split" id="tech-stack">
        <h2>Technical skills</h2>
        <p>{resumeSkills}</p>
      </section>
      <Education />
    </div>
  );
}
