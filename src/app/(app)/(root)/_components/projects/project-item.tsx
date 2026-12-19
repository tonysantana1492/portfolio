import Image from "next/image";

import { Logo } from "@/components/header/logo";
import { UTM_PARAMS } from "@/config/site.config";
import type { Project } from "@/content/profile";
import { addQueryParams } from "@/lib/url";

export function ProjectItem({ project, index }: { project: Project; index: number }) {
  const { start, end } = project.period;
  const [summary, ...rest] = (project.description ?? "").split("\n\n");
  const points = rest
    .flatMap((block) => block.split("\n"))
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2));

  return (
    <div className="screen-line-after px-2">
      <a
        href={addQueryParams(project.link, UTM_PARAMS)}
        target={project.link.startsWith("/") ? undefined : "_blank"}
        rel="noopener"
        className="bp-card mx-auto grid grid-cols-[64px_minmax(0,1fr)] border-edge border-x bg-background max-sm:grid-cols-1 md:max-w-3xl"
      >
        <span className="bg-[color-mix(in_oklab,var(--color-brand)_6%,var(--color-background))] py-4.5 text-center font-mono font-semibold text-2xl text-brand leading-7 shadow-[1px_0_0] shadow-edge max-sm:hidden">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="flex flex-col gap-2.5 px-4 pt-4.5 pb-5">
          <span className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex flex-wrap items-center gap-3">
              <ProjectLogo project={project} />
              <span className="bp-card-title font-semibold text-xl leading-7">{project.title}</span>
              {project.status && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_oklab,#fb923c_14%,var(--color-background))] px-2.5 py-0.5 font-medium font-mono text-[#ea580c] text-[11px] uppercase tracking-[0.06em] dark:text-[#fdba74]">
                  <span className="size-1.5 rounded-full bg-[#fb923c]" />
                  {project.status}
                </span>
              )}
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-muted-foreground text-xs">
              <span className="bp-pulse size-1.75 rounded-full bg-brand" />
              {start} — {end ?? "Present"}
            </span>
          </span>

          {summary && <span className="text-foreground/85 text-sm leading-6">{summary}</span>}

          {points.length > 0 && (
            <span className="flex flex-col gap-1.5 text-muted-foreground text-sm leading-[22px]">
              {points.map((point) => (
                <span key={point} className="flex gap-2.5">
                  <span className="shrink-0 text-brand">—</span>
                  <span>{renderEmphasis(point)}</span>
                </span>
              ))}
            </span>
          )}

          {project.skills.length > 0 && (
            <span className="flex flex-wrap gap-1.5 pt-1">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-surface px-2.5 py-px font-mono text-foreground/85 text-xs"
                >
                  {skill}
                </span>
              ))}
            </span>
          )}
        </span>
      </a>
      {["pressjet", "hauler-network"].includes(project.id) && (
        <div className="mx-auto flex flex-wrap gap-x-5 border-edge border-x px-4 pb-3 font-mono text-brand text-xs sm:pl-20 md:max-w-3xl [&_a:hover]:underline [&_a]:py-2">
          {project.id === "pressjet" ? (
            <>
              <a href="/blog/building-a-native-pdf-engine">Engineering case study →</a>
              <a href="https://pressjet.dev/playground/">Try the editor ↗</a>
              <a href="https://github.com/tonysantana1492/pressjet">Source &amp; license ↗</a>
            </>
          ) : (
            <a href="/blog/offline-vehicle-release">Offline handover prototype →</a>
          )}
        </div>
      )}
    </div>
  );
}

function ProjectLogo({ project }: { project: Project }) {
  if (!project.logo) {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-[9px] bg-zinc-900 p-1.5 text-zinc-50">
        <Logo aria-hidden className="size-full" />
      </span>
    );
  }

  return (
    <Image
      src={project.logo}
      alt=""
      width={36}
      height={36}
      unoptimized
      className="size-9 shrink-0 rounded-[9px] object-contain"
    />
  );
}

/** Bold lead-ins such as `**Pagination you can trust.**` in a project's bullet list. */
function renderEmphasis(text: string) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: parts are positional and never reorder.
      <span key={index} className="font-semibold text-foreground">
        {part}
      </span>
    ) : (
      part
    )
  );
}
