"use client";

import { GraphChildren } from "@/app/(app)/(root)/_components/github-contributions/graph-children";
import { type Activity, ContributionGraph } from "@/components/shared/contribution-graph";
export default function Calendar({ contributions }: { contributions: Activity[] }) {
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
