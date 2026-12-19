import { invoiceRun } from "@/content/pressjet";
import { PROFILE } from "@/content/profile";

function projectNotes() {
  return (
    PROFILE.sections.projects?.items
      .map((p) =>
        [
          `## [${p.title}](${new URL(p.link, PROFILE.website)})`,
          p.status,
          p.description,
          p.decision,
          ...(p.details?.map(([title, text]) => `**${title}** — ${text}`) ?? []),
          p.evidence,
          p.id === "pressjet"
            ? `[Benchmark methodology and limitations](${invoiceRun.report})`
            : null,
        ]
          .filter(Boolean)
          .join("\n\n")
      )
      .join("\n\n") ?? ""
  );
}
export function GET() {
  return new Response("# Selected work\n\n" + projectNotes(), {
    headers: { "Content-Type": "text/markdown;charset=utf-8" },
  });
}
