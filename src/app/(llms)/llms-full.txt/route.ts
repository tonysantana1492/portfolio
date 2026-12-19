import { GET as about } from "../about.md/route";
import { GET as experience } from "../experience.md/route";
import { GET as projects } from "../projects.md/route";
import { credentials, expertise, languages } from "@/content/expertise";
import { PROFILE } from "@/content/profile";
import { getLLMText } from "@/lib/get-llm-text";
import { getAllPosts } from "@/services/blog";
export async function GET() {
  const articles = await Promise.all(getAllPosts().map(getLLMText));
  const text = [
    `# ${PROFILE.displayName} — ${PROFILE.jobTitle}`,
    PROFILE.bio,
    await (await about()).text(),
    await projects().text(),
    await (await experience()).text(),
    "## Engineering expertise",
    ...expertise.map(([title, description]) => `- ${title} — ${description}`),
    "## Education",
    ...(PROFILE.sections.educations?.items.map(
      (s) => s.companyName + " — " + s.positions[0].description
    ) ?? []),
    credentials,
    languages,
    "## Technical writing",
    ...articles,
  ].join("\n\n");
  return new Response(text, { headers: { "Content-Type": "text/plain;charset=utf-8" } });
}
