import { notFound } from "next/navigation";

import { PROFILE } from "@/content/profile";
import { buildResumeHtml } from "@/lib/resume-print-html";
import { getAllCVs, getCvBySlug } from "@/services/resume";

export function generateStaticParams() {
  return getAllCVs().map((cv) => ({ slug: cv.slug }));
}

/** The résumé as print HTML, which the Download PDF button renders with PressJet in the browser. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getCvBySlug(slug)) notFound();

  return new Response(buildResumeHtml(PROFILE), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
