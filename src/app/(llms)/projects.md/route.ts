import { PROFILE } from "@/content/profile";

const content = `# Projects

${PROFILE.sections.projects?.items
  .map((item) => {
    const skills = `\n\nSkills: ${item.skills.join(", ")}`;
    const description = item.description ? `\n\n${item.description.trim()}` : "";
    const resources = item.resources?.length
      ? "\n\n" +
        item.resources
          .map(({ label, href }) => `- [${label}](${new URL(href, PROFILE.website).href})`)
          .join("\n")
      : "";
    return `## ${item.title}\n\nStatus: ${item.status} · Project URL: ${new URL(item.link, PROFILE.website).href}${skills}${description}${resources}`;
  })
  .join("\n\n")}
`;

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
