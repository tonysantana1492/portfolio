import { credentials } from "@/content/expertise";
export function GET() {
  return new Response("# Certifications\n\n" + credentials, {
    headers: { "Content-Type": "text/markdown;charset=utf-8" },
  });
}
