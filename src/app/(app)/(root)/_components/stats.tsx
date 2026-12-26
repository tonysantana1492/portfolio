import { Row } from "@/components/shared/blueprint";
import {
  CAREER_IMPACT,
  type IProfile,
  PRESSJET_MEMORY_BENCHMARK,
  PRESSJET_TIME_BENCHMARK,
  softwareYears,
} from "@/content/profile";
import { cn } from "@/lib/utils";

export function Stats({ profile }: { profile: IProfile }) {
  // Counted from the profile's last update so the page stays static.
  const years = softwareYears(profile);

  return (
    <Row innerClassName="grid grid-cols-4 max-sm:grid-cols-2">
      <Stat delay="0.05s" label="years in software engineering">
        {years}
        <span className="text-brand">+</span>
      </Stat>
      <Stat delay="0.12s" label={CAREER_IMPACT.deployment.label}>
        {CAREER_IMPACT.deployment.value}
      </Stat>
      <Stat delay="0.19s" label={PRESSJET_MEMORY_BENCHMARK.label}>
        {PRESSJET_MEMORY_BENCHMARK.value}
      </Stat>
      <Stat delay="0.26s" label={PRESSJET_TIME_BENCHMARK.label} last>
        {PRESSJET_TIME_BENCHMARK.value}
      </Stat>
    </Row>
  );
}

function Stat({
  label,
  delay,
  last,
  children,
}: {
  label: string;
  delay: string;
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "bp-rise p-4 shadow-[0_1px_0] shadow-edge",
        !last && "shadow-[1px_0_0,0_1px_0] max-sm:even:shadow-[0_1px_0]"
      )}
      style={{ animationDelay: delay }}
    >
      <div className="font-semibold text-[28px] leading-[34px] tracking-[-0.02em]">{children}</div>
      <div className="font-mono text-muted-foreground text-xs">{label}</div>
    </div>
  );
}
