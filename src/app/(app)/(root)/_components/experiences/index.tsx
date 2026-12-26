import Image from "next/image";

import { Row, SectionHeader } from "@/components/shared/blueprint";
import type { Experience, IProfile } from "@/content/profile";
import { cn } from "@/lib/utils";

type TimelineEntry = {
  id: string;
  company: Experience;
  title: string;
  period: string;
  employmentType?: string;
  points: string[];
  skills: string[];
  current: boolean;
};

function toPoints(description?: string) {
  return (description ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2));
}

/** The résumé variant leads each entry with the role; the home page leads with the company. */
export function Experiences({
  profile,
  index = "06",
  variant = "home",
}: {
  profile: IProfile;
  index?: string;
  variant?: "home" | "resume";
}) {
  const section = profile.sections.experiences;
  const entries: TimelineEntry[] = (section?.items ?? []).flatMap((company) =>
    company.positions.map((position) => ({
      id: `${company.id}-${position.id}`,
      company,
      title: position.title,
      period: `${position.employmentPeriod.start} — ${position.employmentPeriod.end ?? "Present"}`,
      employmentType: position.employmentType,
      points: toPoints(
        variant === "home"
          ? (position.homeDescription ?? position.description)
          : position.description
      ),
      skills: position.skills ?? [],
      current: Boolean(company.isCurrentEmployer && !position.employmentPeriod.end),
    }))
  );

  return (
    <section id={section?.id}>
      <SectionHeader index={index} title={section?.name ?? "Experience"} />
      <Row innerClassName="relative py-2">
        <span
          aria-hidden
          className="absolute top-7 bottom-7 left-[31px] w-px bg-[linear-gradient(var(--color-brand),var(--color-border)_30%,var(--color-border))] max-sm:left-[15px]"
        />
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="grid grid-cols-[64px_minmax(0,1fr)] py-3 pr-4 max-sm:grid-cols-[32px_minmax(0,1fr)]"
          >
            <span className="flex justify-center pt-1.5">
              <span
                className={cn(
                  "relative rounded-full shadow-[0_0_0_4px_var(--color-background)]",
                  entry.current
                    ? "bp-pulse size-3 bg-brand"
                    : "size-2.5 bg-background shadow-[inset_0_0_0_2px_var(--color-muted-foreground),0_0_0_4px_var(--color-background)]"
                )}
              />
            </span>

            <div className="flex flex-col gap-2">
              {variant === "resume" ? (
                <>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="font-semibold text-[19px] leading-7">{entry.title}</span>
                    <span className="font-mono text-muted-foreground text-xs">{entry.period}</span>
                  </div>
                  <span className="text-[15px] text-foreground/90">
                    {entry.company.companyName}
                    {entry.employmentType && (
                      <span className="font-mono text-muted-foreground text-xs">
                        {" "}
                        · {entry.employmentType}
                      </span>
                    )}
                  </span>
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <span className="flex items-center gap-2.5">
                      {entry.company.companyLogo && (
                        <Image
                          src={entry.company.companyLogo}
                          alt=""
                          width={24}
                          height={24}
                          unoptimized
                          className="size-6 rounded-md object-contain"
                        />
                      )}
                      <span className="font-semibold text-lg">{entry.company.companyName}</span>
                    </span>
                    <span className="font-mono text-muted-foreground text-xs">{entry.period}</span>
                  </div>

                  <span className="font-medium text-[15px] text-foreground/90">
                    {entry.title}
                    {entry.employmentType && (
                      <span className="font-mono font-normal text-muted-foreground text-xs">
                        {" "}
                        · {entry.employmentType}
                      </span>
                    )}
                  </span>
                </>
              )}

              {entry.points.length > 0 && (
                <span className="flex flex-col gap-1 text-muted-foreground text-sm leading-[22px]">
                  {entry.points.map((point) => (
                    <span key={point} className="flex gap-2.5">
                      <span className="shrink-0 text-brand">—</span>
                      <span>{point}</span>
                    </span>
                  ))}
                </span>
              )}

              {entry.skills.length > 0 && (
                <span className="flex flex-wrap gap-1.5">
                  {entry.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-surface px-2.5 py-px font-mono text-[11px] text-foreground/85"
                    >
                      {skill}
                    </span>
                  ))}
                </span>
              )}
            </div>
          </div>
        ))}
      </Row>
    </section>
  );
}
