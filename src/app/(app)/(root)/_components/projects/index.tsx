import { ProjectItem } from "./project-item";
import { SectionHeader } from "@/components/shared/blueprint";
import type { IProfile } from "@/content/profile";

export function Projects({ profile }: { profile: IProfile }) {
  const projects = profile.sections.projects;
  const items = projects?.items ?? [];

  return (
    <section id={projects?.id}>
      <SectionHeader index="02" title={projects?.name ?? "Projects"}>
        <sup className="ml-1.5 select-none font-mono font-normal text-[13px] text-muted-foreground">
          ({items.length})
        </sup>
      </SectionHeader>
      {items.map((project, index) => (
        <ProjectItem key={project.id} project={project} index={index} />
      ))}
    </section>
  );
}
