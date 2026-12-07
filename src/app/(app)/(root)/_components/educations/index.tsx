import { GraduationCapIcon } from "lucide-react";
import { Row, SectionHeader } from "@/components/shared/blueprint";
import type { IProfile } from "@/content/profile";

/** `detailed` is the résumé version: degree, period, place and focus areas. */
export function Educations({
  profile,
  index = "07",
  detailed = false,
}: {
  profile: IProfile;
  index?: string;
  detailed?: boolean;
}) {
  const section = profile.sections.educations;

  return (
    <section id={section?.id}>
      <SectionHeader index={index} title={section?.name ?? "Education"} />
      {section?.items.map((education) => {
        const degree = education.positions[0];

        if (detailed && degree) {
          return (
            <Row key={education.id} innerClassName="flex gap-4 px-4 py-5">
              <EducationIcon size="size-11" />
              <span className="flex min-w-0 flex-col gap-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="font-semibold text-lg">{degree.title}</span>
                  <span className="font-mono text-muted-foreground text-xs">
                    {degree.employmentPeriod.start} — {degree.employmentPeriod.end ?? "Present"}
                  </span>
                </span>
                <span className="text-[15px] text-foreground/90">
                  {education.companyName}
                  {degree.location && (
                    <span className="font-mono text-muted-foreground text-xs">
                      {" "}
                      · {degree.location}
                    </span>
                  )}
                </span>
                <span className="text-muted-foreground text-sm leading-[23px]">
                  {degree.description}
                  {degree.skills?.length ? ` Focus: ${degree.skills.join(", ")}.` : null}
                </span>
              </span>
            </Row>
          );
        }

        return (
          <Row key={education.id} innerClassName="flex items-center gap-3.5 px-4 py-4.5">
            <EducationIcon size="size-10" />
            <span className="flex flex-col">
              <span className="font-semibold text-[17px]">{education.companyName}</span>
              {degree && (
                <span className="font-mono text-muted-foreground text-xs">{degree.title}</span>
              )}
            </span>
          </Row>
        );
      })}
    </section>
  );
}

function EducationIcon({ size }: { size: string }) {
  return (
    <span
      className={`flex ${size} shrink-0 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--color-brand)_14%,var(--color-muted))] text-brand`}
    >
      <GraduationCapIcon className="size-5" aria-hidden />
    </span>
  );
}
