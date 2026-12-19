import { Suspense } from "react";

import { GitHubContributionFallback, GitHubContributionGraph } from "./graph";
import { Packages } from "./packages";
import { Row, SectionHeader } from "@/components/shared/blueprint";
import { ScrollPausedAnimations } from "@/components/shared/scroll-paused-animations";

export function GitHubContributions({ index = "04" }: { index?: string }) {
  return (
    <section id="open-source">
      <SectionHeader index={index} title="Open source" />
      <Packages />
      <Row innerClassName="px-4 pt-4">
        <h3 className="font-semibold">GitHub contributions</h3>
      </Row>
      <Row innerClassName="px-2 py-3">
        <ScrollPausedAnimations>
          <Suspense fallback={<GitHubContributionFallback />}>
            <GitHubContributionGraph />
          </Suspense>
        </ScrollPausedAnimations>
      </Row>
    </section>
  );
}
