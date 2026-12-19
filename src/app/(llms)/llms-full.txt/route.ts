import dayjs from "dayjs";
import { SITE_INFO } from "@/config/site.config";
import { groupSkills, PROFILE } from "@/content/profile";
import { getLLMText } from "@/lib/get-llm-text";
import { getAllPosts } from "@/services/blog";

const allPosts = getAllPosts();

const aboutText = `## About

${PROFILE.sections.about?.content?.trim() ?? ""}

### Personal Information

- First Name: ${PROFILE.firstName}
- Last Name: ${PROFILE.lastName}
- Display Name: ${PROFILE.displayName}
- Location: ${PROFILE.address}
- Website: ${PROFILE.website}

### Social Links

${PROFILE.sections.socialLinks?.items.map((item) => `- [${item.title}](${item.href})`).join("\n")}

### Tech Stack

${groupSkills(PROFILE)
  .map(
    ({ label, items }) =>
      `#### ${label}\n\n${items.map((item) => `- [${item.title}](${item.href})`).join("\n")}`
  )
  .join("\n\n")}\n`;

const experienceText = `## Experience

${PROFILE.sections.experiences?.items
  .map((item) =>
    item.positions
      .map((position) => {
        const skills = position.skills?.map((skill) => skill).join(", ") || "N/A";
        return `### ${position.title} | ${item.companyName}\n\nDuration: ${
          position.employmentPeriod.start
        } - ${
          position.employmentPeriod.end || "Present"
        }\n\nSkills: ${skills}\n\n${position.description?.trim()}`;
      })
      .join("\n\n")
  )
  .join("\n\n")}
`;

const projectsText = `## Projects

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
    return `### ${item.title}\n\nStatus: ${item.status} · Project URL: ${new URL(item.link, PROFILE.website).href}${skills}${description}${resources}`;
  })
  .join("\n\n")}
`;

async function getBlogContent() {
  const text = await Promise.all(
    allPosts.map(
      async (item) =>
        `---\ntitle: "${item.metadata.title}"\ndescription: "${
          item.metadata.description
        }"\nlast_updated: "${dayjs(item.metadata.updatedAt || item.metadata.createdAt).format(
          "MMMM D, YYYY"
        )}"\nsource: "${SITE_INFO.url}/blog/${item.slug}"\n---\n\n${await getLLMText(item)}`
    )
  );
  return text.join("\n\n");
}

async function getContent() {
  return `# ${PROFILE.displayName} · ${PROFILE.jobTitle}

${aboutText}
${experienceText}
${projectsText}


## Blog

${await getBlogContent()}`;
}

export async function GET() {
  return new Response(await getContent(), {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
