import { LoaderIcon } from "lucide-react";
import { GraphChildren } from "@/app/(app)/(root)/_components/github-contributions/graph-children";
import { type Activity, ContributionGraph } from "@/components/shared/contribution-graph";
import { getGitHubContributions } from "@/content/github-contributions";

export async function GitHubContributionGraph() {
  const contributions = calibrateLevels(await getGitHubContributions());

  if (!contributions.length) return null;
  return (
    <ContributionGraph
      className="mx-auto py-1"
      data={contributions}
      blockSize={10}
      blockMargin={3}
      blockRadius={3}
    >
      <GraphChildren />
    </ContributionGraph>
  );
}

export function GitHubContributionFallback() {
  return (
    <div className="flex h-[162px] w-full items-center justify-center">
      <LoaderIcon className="animate-spin text-muted-foreground" />
    </div>
  );
}

/**
 * GitHub buckets days against the busiest ones, so a single heavy week flattens the rest of the
 * year into level 1. Levels here follow the quartiles of the days with any activity instead.
 */
function calibrateLevels(contributions: Activity[]): Activity[] {
  const active = contributions
    .map((day) => day.count)
    .filter((count) => count > 0)
    .sort((a, b) => a - b);
  if (active.length === 0) return contributions;

  const quartile = (q: number) =>
    active[Math.min(active.length - 1, Math.floor(q * active.length))];
  const [q1, q2, q3] = [quartile(0.25), quartile(0.5), quartile(0.75)];

  return contributions.map((day) => {
    if (day.count === 0) return { ...day, level: 0 };
    const level = day.count <= q1 ? 1 : day.count <= q2 ? 2 : day.count <= q3 ? 3 : 4;
    return { ...day, level };
  });
}
