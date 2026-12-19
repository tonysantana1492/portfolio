export function GET() {
  return new Response("# Awards\n\nNo awards listed.", {
    headers: { "Content-Type": "text/markdown;charset=utf-8" },
  });
}
