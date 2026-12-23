export type DemoDecision = "approve" | "reject";
export type DemoAnswer = { published: boolean; title: string; description: string };

const ANSWERS: Record<DemoDecision, DemoAnswer> = {
  approve: {
    published: true,
    title: "The preview is live",
    description: "Approved by you, confirmed by the server.",
  },
  reject: {
    published: false,
    title: "The preview stays private",
    description: "Nothing was published.",
  },
};

/** Answers the approval demo on the home page. It stores and publishes nothing. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const decision = body && typeof body === "object" && "decision" in body ? body.decision : null;
  if (decision !== "approve" && decision !== "reject") {
    return Response.json({ error: "Send approve or reject as the decision." }, { status: 400 });
  }
  return Response.json(ANSWERS[decision], { headers: { "Cache-Control": "no-store" } });
}
