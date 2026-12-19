import { Row, SectionHeader } from "@/components/shared/blueprint";
import type { IProfile, TechStack as TechStackItem } from "@/content/profile";
import { TECH_ICONS } from "@/content/tech-icons";
import { cn } from "@/lib/utils";

const applications: Record<string, [string, string]> = {
  Languages: ["Languages & runtimes", "building-a-native-pdf-engine"],
  Frontend: ["Frontend", "lets0-next-to-tanstack"],
  Backend: ["Backend", "identifier-first-authentication"],
  Data: ["Data", "one-credit-ledger-three-payment-providers"],
  Mobile: ["Mobile", "offline-vehicle-release"],
  "Cloud & DevOps": ["Infrastructure & DevOps", "monorepo-in-docker"],
  AI: ["AI & agent systems", "switching-ai-providers"],
  Testing: ["Core engineering", "benchmarking-pdf-renderers"],
  Architecture: ["Software architecture", "building-hauler-network"],
};

/** `compact` is the résumé version: no marquee, no counts, smaller tiles. */
export function TeckStack({
  profile,
  index = "05",
  compact = false,
}: {
  profile: IProfile;
  index?: string;
  compact?: boolean;
}) {
  const techStack = profile.sections.techStack;
  const items = techStack?.items ?? [];

  const groups = new Map<string, TechStackItem[]>();
  for (const item of items) {
    const group = ["graphql", "kafka"].includes(item.key)
      ? "Architecture"
      : item.key === "webassembly"
        ? "Languages"
        : (item.categories[0] ?? "Other");
    groups.set(group, [...(groups.get(group) ?? []), item]);
  }

  return (
    <section id={techStack?.id}>
      <SectionHeader
        index={index}
        title={techStack?.name ?? "Tech Stack"}
        aside={
          compact ? undefined : (
            <span className="font-mono text-muted-foreground text-xs">{items.length} tools</span>
          )
        }
      />

      {!compact && (
        <Row innerClassName="bp-marquee-wrap overflow-hidden bg-surface py-3.5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="bp-marquee flex w-max gap-7 pl-7" aria-hidden>
            {[...items, ...items].map((tech, index) => (
              <span
                key={`${tech.key}-${index}`}
                className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-foreground/85 text-sm"
              >
                <TechMark itemKey={tech.key} size={20} />
                {tech.title}
              </span>
            ))}
          </div>
        </Row>
      )}

      {[...groups.entries()].map(([group, groupItems]) => (
        <Row key={group} innerClassName="grid grid-cols-[150px_minmax(0,1fr)] max-sm:grid-cols-1">
          <div
            className={cn(
              "flex flex-col gap-0.5 border-edge px-4 max-sm:border-b sm:border-r",
              compact ? "py-3" : "py-3.5"
            )}
          >
            <span className="font-medium font-mono text-foreground/90 text-xs uppercase tracking-[0.08em]">
              {applications[group]?.[0] ?? group}
            </span>
            {applications[group] && (
              <a
                href={`/blog/${applications[group][1]}`}
                className="py-1 text-brand text-xs underline underline-offset-4"
              >
                Read example →
              </a>
            )}
            {!compact && (
              <span className="font-mono text-[11px] text-muted-foreground">
                {groupItems.length} {groupItems.length === 1 ? "tool" : "tools"}
              </span>
            )}
          </div>
          <ul className={cn("flex flex-wrap", compact ? "gap-1.5 px-3 py-2.5" : "gap-2 p-3")}>
            {groupItems.map((tech) => (
              <li key={tech.key} className="flex">
                <a
                  href={tech.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "bp-tile inline-flex items-center border border-border bg-surface font-medium text-[13px] text-foreground/90",
                    compact
                      ? "h-7.5 gap-1.75 rounded-lg pr-2.5 pl-2"
                      : "h-9 gap-2 rounded-[10px] pr-3 pl-2.5"
                  )}
                  style={{ "--tile-brand": TECH_ICONS[tech.key]?.color } as React.CSSProperties}
                >
                  <TechMark itemKey={tech.key} size={compact ? 16 : 18} />
                  {tech.title}
                </a>
              </li>
            ))}
          </ul>
        </Row>
      ))}
    </section>
  );
}

function TechMark({ itemKey, size }: { itemKey: string; size: number }) {
  const icon = TECH_ICONS[itemKey];
  if (!icon) return null;

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="shrink-0">
      <path d={icon.path} fill={icon.color} fillRule={icon.fillRule ?? "nonzero"} />
    </svg>
  );
}
