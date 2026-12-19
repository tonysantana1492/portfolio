import { credentials, languages } from "@/content/expertise";
import type { ExperiencePosition, IProfile } from "@/content/profile";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function period({ start, end }: ExperiencePosition["employmentPeriod"]) {
  const format = (s: string) => {
    const [m, y] = s.split(".");
    return `${months[Number(m) - 1]} ${y}`;
  };
  return `${format(start)} – ${end ? format(end) : "Present"}`;
}
export const resumeSkills =
  "TypeScript, Rust, WebAssembly, Node.js, NestJS, React, React Native, Vue, MongoDB, PostgreSQL, AWS, Docker, Terraform, CI/CD";
export const resumeSummary =
  "Senior engineer working in software since 2018 and infrastructure since 2016. Experience building clinical AI workflows, PDF engines and transport software.";

export type Line = [tag: "h1" | "h2" | "h3" | "p", text: string];
/** Keep visual and extracted reading order identical across the printable formats. */
export function resumeLines(p: IProfile): Line[] {
  const { experiences, educations, projects } = p.sections;
  const lines: Line[] = [
    ["h1", p.displayName],
    ["p", p.jobTitle],
    ["p", [p.address, atob(p.phoneNumber), atob(p.email)].join(" | ")],
    [
      "p",
      [
        new URL(p.website).hostname,
        `github.com/${p.githubUserName}`,
        `linkedin.com/in/${p.linkedinUserName}`,
      ].join(" | "),
    ],
    ["h2", "Summary"],
    ["p", resumeSummary],
    ["h2", "Professional Experience"],
  ];
  for (const company of experiences?.items ?? []) {
    for (const role of company.positions) {
      lines.push([
        "h3",
        `${role.title}, ${company.companyName} | ${period(role.employmentPeriod)}`,
      ]);
      for (const point of role.description?.split("\n") ?? []) lines.push(["p", point]);
    }
  }
  lines.push(["h2", "Selected Projects"]);
  for (const project of projects?.items ?? []) {
    lines.push(
      [
        "h3",
        [project.title, project.status, project.period.start.slice(-4)].filter(Boolean).join(" | "),
      ],
      ["p", project.resumeText ?? project.description ?? ""]
    );
    if (project.id === "pressjet" && project.evidence) lines.push(["p", project.evidence]);
  }
  lines.push(["h2", "Technical Skills"], ["p", resumeSkills], ["h2", "Education"]);
  for (const school of educations?.items ?? []) {
    for (const degree of school.positions)
      lines.push([
        "p",
        `${degree.description} ${school.companyName}, ${degree.employmentPeriod.end?.slice(-4)}`,
      ]);
  }
  lines.push(["p", credentials], ["p", `Languages | ${languages}`]);
  return lines;
}
