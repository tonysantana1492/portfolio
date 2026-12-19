import { PROFILE, resumeSummary } from "@/content/profile";

export function getAllCVs() {
  return [
    {
      slug: PROFILE.resume.slug,
      metadata: {
        title: PROFILE.displayName,
        description: resumeSummary(PROFILE),
        image: "/images/resume/tony-santana-cv.webp",
        createdAt: PROFILE.dateCreated,
        updatedAt: PROFILE.dateUpdated,
      },
    },
  ];
}

export type Cv = ReturnType<typeof getAllCVs>[number];

export function getCvBySlug(slug: string) {
  return getAllCVs().find((cv) => cv.slug === slug);
}
