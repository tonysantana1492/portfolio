import { SITE_INFO } from "@/config/site.config";
import { PROFILE } from "@/content/profile";
import { getPostIndex } from "@/services/blog";

const base = SITE_INFO.url;
export function GET() {
  const content = [
    `# ${PROFILE.displayName} — ${PROFILE.jobTitle}`,
    `> ${PROFILE.bio}`,
    "## Profile",
    [
      "about.md",
      "experience.md",
      "projects.md",
      "certifications.md",
      "resume/tony-santana.mdx",
      "llms-full.txt",
    ]
      .map((path) => `- [${path}](${base}/${path})`)
      .join("\n"),
    "## Technical writing",
    getPostIndex()
      .map(
        ({ slug, metadata: m }) =>
          `- [${m.title}](${base}/blog/${slug}.mdx) — ${m.category}. ${m.description}`
      )
      .join("\n"),
  ].join("\n\n");
  return new Response(content, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
