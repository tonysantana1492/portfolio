import { Suspense } from "react";

import { Row } from "@/components/shared/blueprint";
import { getGitHubContributions } from "@/content/github-contributions";
import { CAREER_START_YEAR, type IProfile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { getAllPosts } from "@/services/blog";

export function Stats({ profile }: { profile: IProfile }) {
  // Counted from the profile's last update so the page stays static.
  const years = Number(profile.dateUpdated.slice(0, 4)) - CAREER_START_YEAR;
  const technologies = profile.sections.techStack?.items.length ?? 0;
  const articles = getAllPosts().length;

  return (
    <Row innerClassName="grid grid-cols-4 max-sm:grid-cols-2">
      <Stat delay="0.05s" label="years building software">
        {years}
        <span className="text-brand">+</span>
      </Stat>
      <Stat delay="0.12s" label="GitHub contributions in the last year">
        <Suspense fallback="—">
          <ContributionCount />
        </Suspense>
      </Stat>
      <Stat delay="0.19s" label="technologies in my stack">
        {technologies}
      </Stat>
      <Stat delay="0.26s" label="articles published" last>
        {articles}
      </Stat>
    </Row>
  );
}

async function ContributionCount() {
  const contributions = await getGitHubContributions();
  const total = contributions.reduce((sum, day) => sum + day.count, 0);

  return total.toLocaleString("en");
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
