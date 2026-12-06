import Image from "next/image";

import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel";
import { SimpleTooltip } from "@/components/ui/tooltip";
import type { IProfile } from "@/content/profile";
import { cn } from "@/lib/utils";

export function TeckStack({
  profile,
  className,
}: React.ComponentProps<typeof Panel> & { profile: IProfile }) {
  const techStack = profile.sections.techStack;
  const items = techStack?.items ?? [];
  const name = techStack?.name ?? "";
  const id = techStack?.id ?? "";

  return (
    <Panel className={className} id={id}>
      <PanelHeader>
        <PanelTitle>{name}</PanelTitle>
      </PanelHeader>

      <PanelContent
        className={cn(
          "[--pattern-foreground:var(--color-zinc-950)]/5 dark:[--pattern-foreground:var(--color-white)]/5",
          "bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-center bg-size-[10px_10px]",
          "bg-zinc-950/0.75 dark:bg-white/0.75"
        )}
      >
        <ul className="flex select-none flex-wrap gap-4">
          {items.map((tech) => (
            <li key={tech.key} className="flex">
              <SimpleTooltip content={tech.title}>
                <a
                  href={tech.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={tech.title}
                >
                  <Image
                    src={`/tech-icons/${tech.key}.svg`}
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                  />
                </a>
              </SimpleTooltip>
            </li>
          ))}
        </ul>
      </PanelContent>
    </Panel>
  );
}
