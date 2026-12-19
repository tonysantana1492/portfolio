import { getPublicActivity } from "@/content/public-activity";

export async function GET() {
  const data = await getPublicActivity();
  const complete =
    data.contributions.length > 0 &&
    Object.values(data.packages).every((metrics) => metrics.length);
  return Response.json(data, {
    headers: {
      "Cache-Control": complete
        ? "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"
        : "public, max-age=60, s-maxage=60",
    },
  });
}
