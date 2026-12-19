import type { IProfile } from "@/content/profile";
import { resumeLines } from "@/lib/resume";

const prefix = { h1: "# ", h2: "## ", h3: "### ", p: "" };
export function cvToMdx(profile: IProfile) {
  return resumeLines(profile)
    .map(([tag, text]) => prefix[tag] + text)
    .join("\n\n");
}
