import { notFound } from "next/navigation";

import { PROFILE } from "@/content/profile";
import { cvToMdx } from "@/lib/cv-to-mdx";
import { getAllCVs } from "@/services/resume";

export async function generateStaticParams() {
  const cvs = getAllCVs();

  return cvs.map((cv) => ({
    slug: cv.slug,
  }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const allCVs = getAllCVs();
  const cv = allCVs.find((cv) => cv.slug === slug);

  if (!cv) {
    notFound();
  }

  const markdown = cvToMdx(PROFILE).replace(/<\/?(?:Center|Right)>/g, "");
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
