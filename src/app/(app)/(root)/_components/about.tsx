import Image from "next/image";

import { ArrowUpRightIcon, BotIcon, FileTextIcon, ServerIcon } from "lucide-react";
import { Row, SectionHeader } from "@/components/shared/blueprint";
import { PRESSJET } from "@/content/pressjet";
import type { IProfile } from "@/content/profile";

const FOCUS_AREAS = [
  {
    icon: BotIcon,
    title: "AI in products",
    text: "Tool-using assistants, reviewed actions, guardrails and cost limits, agents over MCP.",
  },
  {
    icon: FileTextIcon,
    title: "Documents at scale",
    text: "PDF generation, pagination and digital signatures in Rust and WebAssembly.",
  },
  {
    icon: ServerIcon,
    title: "Platforms end to end",
    text: "APIs, web and mobile apps, payments, CI/CD and cloud infrastructure on AWS.",
  },
];

const PRESSJET_ORANGE = "#ff6038";

export function About({ profile, index = "01" }: { profile: IProfile; index?: string }) {
  const about = profile.sections.about;
  const [intro, ...rest] = (about?.content ?? "").split("\n\n");

  return (
    <>
      <SectionHeader index={index} title={about?.name ?? "Summary"} id={about?.id} />
      <Row innerClassName="flex flex-col gap-3.5 px-4 py-5 text-base text-muted-foreground leading-7 [&_a]:font-semibold [&_a]:text-foreground [&_a]:underline [&_a]:decoration-brand [&_a]:underline-offset-4 [&_strong]:font-medium [&_strong]:text-foreground">
        <div className="text-pretty font-medium text-[19px] text-foreground leading-[31px] tracking-[-0.01em] [&_strong]:text-brand">
          <p>{renderEmphasis(intro)}</p>
        </div>
        {rest.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{renderEmphasis(paragraph)}</p>
        ))}

        <div className="my-1 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {FOCUS_AREAS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex flex-col gap-2 rounded-xl bg-surface p-3.5 shadow-[inset_0_0_0_1px] shadow-edge"
            >
              <span className="flex items-center gap-2 font-semibold text-foreground text-sm">
                <Icon className="size-4 text-brand" aria-hidden />
                {title}
              </span>
              <span className="text-[13px] leading-[21px]">{text}</span>
            </div>
          ))}
        </div>

        <PressJetCard />
      </Row>
    </>
  );
}

function PressJetCard() {
  return (
    <a
      href={PRESSJET.url}
      target="_blank"
      rel="noopener"
      className="bp-card group no-underline! relative my-1.5 flex flex-col gap-3.5 overflow-hidden rounded-2xl p-5 text-foreground"
      style={{
        border: `1px solid color-mix(in oklab, ${PRESSJET_ORANGE} 35%, var(--color-edge))`,
        background: `radial-gradient(420px circle at 100% 0%, color-mix(in oklab, ${PRESSJET_ORANGE} 14%, transparent), transparent 70%), var(--color-surface)`,
      }}
    >
      <span className="flex flex-wrap items-center gap-3.5">
        <Image src="/images/projects/pressjet.svg" alt="" width={44} height={44} unoptimized />
        <span className="flex min-w-50 flex-1 flex-col leading-[1.3]">
          <span className="font-mono text-[#ff8a6a] text-[11px] uppercase tracking-widest">
            {PRESSJET.label}
          </span>
          <span className="bp-card-title font-semibold text-[22px] tracking-[-0.015em]">
            PressJet
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#ff8a6a] text-[13px]">
          pressjet.dev
          <ArrowUpRightIcon className="bp-arrow size-3.5" />
        </span>
      </span>

      <span className="font-normal text-base text-foreground/90 leading-[27px]">
        {PRESSJET.description}
      </span>

      <span className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PRESSJET.facts.map(({ value, label }) => (
          <span
            key={label}
            className="flex flex-col rounded-[10px] bg-foreground/3 px-3 py-2.5 shadow-[inset_0_0_0_1px] shadow-edge"
          >
            <span className="font-semibold text-xl">{value}</span>
            <span className="font-mono text-[11px] text-muted-foreground">{label}</span>
          </span>
        ))}
      </span>
    </a>
  );
}

/** Renders `**bold**` spans from the profile copy; the summary uses no other Markdown. */
function renderEmphasis(text: string) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: parts are positional and never reorder.
      <strong key={index}>{part}</strong>
    ) : (
      part
    )
  );
}
