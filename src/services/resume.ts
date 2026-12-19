import { PROFILE } from "@/content/profile";
import { cvToMdx } from "@/lib/cv-to-mdx";
import type { Post } from "@/types/post";

export type Cv = Post;
export function getAllCVs(): Cv[] {
  return [
    {
      slug: "tony-santana",
      metadata: {
        title: `${PROFILE.displayName} - Resume`,
        description: PROFILE.bio,
        createdAt: PROFILE.dateCreated,
        updatedAt: PROFILE.dateUpdated,
      },
      content: cvToMdx(PROFILE),
    },
  ];
}
export function getCvBySlug(slug: string) {
  return getAllCVs().find((cv) => cv.slug === slug);
}
