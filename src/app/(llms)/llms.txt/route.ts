import { SITE_INFO } from "@/config/site.config";
import { PROFILE } from "@/content/profile";
import { getAllPosts } from "@/services/blog";

const allPosts = getAllPosts();

const content = `# ${SITE_INFO.url}

> ${PROFILE.jobTitle} · ${PROFILE.bio}

- [About](${SITE_INFO.url}/about.md): A quick intro to me, my tech stack, and how to connect.
- [Experience](${
  SITE_INFO.url
}/experience.md): Highlights from my career and key roles I've taken on.
- [Projects](${SITE_INFO.url}/projects.md): Selected projects that show my skills and creativity.
- [Résumé](${SITE_INFO.url}/resume/${PROFILE.resume.slug}.mdx): Machine-readable résumé from the shared profile.
- [Open source](${SITE_INFO.url}/#open-source)
- [PressJet case study](${SITE_INFO.url}/blog/building-a-native-pdf-engine)

## Blog

${allPosts
  .map(
    (item) =>
      `- [${item.metadata.title}](${SITE_INFO.url}/blog/${item.slug}.mdx): ${item.metadata.description}`
  )
  .join("\n")}
`;

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
