import { Suspense } from "react";

import { GitHubContributionFallback, GitHubContributionGraph } from "./graph";
import { Row, SectionHeader } from "@/components/shared/blueprint";
import { ScrollPausedAnimations } from "@/components/shared/scroll-paused-animations";

export function GitHubContributions() {
  return (
    <section>
      <SectionHeader index="04" title="GitHub Contributions" />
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
