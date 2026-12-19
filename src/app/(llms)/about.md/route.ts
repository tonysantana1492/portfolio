import { groupSkills, PROFILE } from "@/content/profile";

const content = `# About

${PROFILE.sections.about?.content ? PROFILE.sections.about.content.trim() : ""}

## Personal Information

- First Name: ${PROFILE.firstName}
- Last Name: ${PROFILE.lastName}
- Location: ${PROFILE.address}
- Website: ${PROFILE.website}

## Social Links

${
  PROFILE.sections.socialLinks?.items
    ?.map((item) => `- [${item.title}](${item.href})`)
    ?.join("\n") ?? ""
}

## Tech Stack

${groupSkills(PROFILE)
  .map(
    ({ label, items }) =>
      `### ${label}\n\n${items.map((item) => `- [${item.title}](${item.href})`).join("\n")}`
  )
  .join("\n\n")}\n`;

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
