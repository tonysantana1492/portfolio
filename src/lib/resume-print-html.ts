import type { IProfile } from "@/content/profile";
import { resumeLines } from "@/lib/resume";

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export const printStyle = `
@page {size: 612pt 792pt; margin: 36pt 40pt;}
.plain-resume {background:white;color:black;font:11pt "IBM Plex Sans",sans-serif;line-height:1.25;margin:0;}
.plain-resume h1 {font-size:19pt;font-weight:700;line-height:1.15;margin:0 0 2pt;}
.plain-resume h2 {font-size:12.5pt;font-weight:700;line-height:1.2;margin:10pt 0 2pt;break-after:avoid;}
.plain-resume h3 {font-size:11pt;font-weight:700;line-height:1.25;margin:5pt 0 1pt;break-after:avoid;}
.plain-resume p {font-size:11pt;line-height:1.25;margin:0 0 1pt;}
`;
export function buildResumeHtml(profile: IProfile) {
  const body = resumeLines(profile)
    .map(([tag, text]) => `<${tag}>${escapeHtml(text)}</${tag}>`)
    .join("\n");
  return `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><title>${escapeHtml(profile.displayName)} - Resume</title><style>${printStyle}</style></head><body class="plain-resume">${body}</body></html>`;
}
