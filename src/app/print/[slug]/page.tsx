import { notFound } from "next/navigation";

import { PROFILE } from "@/content/profile";
import { resumeLines } from "@/lib/resume";
import { printStyle } from "@/lib/resume-print-html";
import { getAllCVs, getCvBySlug } from "@/services/resume";

export function generateStaticParams() {
  return getAllCVs().map(({ slug }) => ({ slug }));
}

export const metadata = { robots: { index: false, follow: false } };
export default async function PrintPage({ params }: { params: Promise<{ slug: string }> }) {
  if (!getCvBySlug((await params).slug)) notFound();
  return (
    <>
      <style>
        {printStyle +
          `@media screen{.plain-resume{max-width:612pt;margin:auto;padding:36pt 40pt;}} .plain-resume{font-family:var(--font-ibm-plex-sans), sans-serif;}`}
      </style>
      <main className="plain-resume" data-testid="print-container">
        {resumeLines(PROFILE).map(([Tag, text]) => (
          <Tag key={text}>{text}</Tag>
        ))}
      </main>
    </>
  );
}
