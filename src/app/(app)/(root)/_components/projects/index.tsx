import { ProjectItem } from "./project-item";
import { Row, SectionHeader } from "@/components/shared/blueprint";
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
      <Row innerClassName="px-4 py-5">
        <h3 className="font-mono text-muted-foreground text-xs uppercase tracking-wider">
          Lab · Experiments
        </h3>
        <div className="mt-3 grid gap-5 sm:grid-cols-2">
          <div>
            <a
              className="inline-block py-1 font-semibold text-brand underline underline-offset-4"
              href="https://living-miami.vercel.app/"
            >
              Living Miami ↗
            </a>
            <p className="text-sm leading-6">
              I’m testing how much detail a 3D map of downtown Miami can show on a phone. Open the
              prototype and move from street level to the skyline to compare how buildings and
              streets read at each scale.
            </p>
          </div>
          <div>
            <a
              className="inline-block py-1 font-semibold text-brand underline underline-offset-4"
              href="https://pressjet.dev/playground/"
            >
              WebAssembly PDF editor ↗
            </a>
            <p className="text-sm leading-6">
              Try a longer paragraph in a PressJet template and watch where the page breaks move.
              The editor runs the Rust layout engine in your browser.
            </p>
          </div>
        </div>
      </Row>
    </section>
  );
}
