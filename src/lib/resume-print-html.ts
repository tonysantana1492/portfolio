import { PRESSJET } from "@/content/pressjet";
import { CAREER_START_YEAR, type IProfile } from "@/content/profile";
import { formatPhone } from "@/lib/libphonenumber";

/**
 * Builds the résumé as print HTML for PressJet. It uses only what PressJet's print profile reads
 * (flex, borders, `@page` margin boxes, embedded fonts), so the PDF renders without a browser.
 * Flex items are `<div>`s: PressJet merges sibling `<span>`s into one text run, even in a flex row.
 */

const BRAND = "#0284c7";
const PRESSJET_ORANGE = "#ff6038";

function escapeHtml(text = "") {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** `**bold**` in the profile copy becomes <strong>; nothing else is interpreted. */
function emphasis(text: string) {
  return escapeHtml(text)
    .split("**")
    .map((part, index) => (index % 2 === 1 ? `<strong>${part}</strong>` : part))
    .join("");
}

function bullets(description?: string) {
  return (description ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2));
}

const LOGO_SVG = `<svg class="mark" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="18" y="20" width="64" height="14" rx="1.5" fill="#09090b"/>
  <path d="M43 34H57V84L50 77L43 84Z" fill="${BRAND}"/>
  <path d="M43 34H57L43 44Z" fill="#000000" fill-opacity="0.38"/>
</svg>`;

const STYLES = `
@page {
  size: A4;
  margin: 16mm 16mm 18mm;
  @bottom-left { content: "tonysantana.dev"; font-family: "IBM Plex Mono"; font-size: 7.5pt; color: #71717a; }
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font-family: "IBM Plex Mono"; font-size: 7.5pt; color: #71717a; }
}
body { margin: 0; font-family: "IBM Plex Sans", sans-serif; font-size: 9.5pt; line-height: 1.5; color: #27272a; }
h1, h2, h3, p { margin: 0; }
strong { font-weight: 600; color: #09090b; }
a { color: inherit; text-decoration: none; }
.mono { font-family: "IBM Plex Mono", monospace; }

.header { display: flex; align-items: center; gap: 14pt; padding-bottom: 12pt; border-bottom: 1.5pt solid #09090b; }
.header .who { flex: 1; }
.eyebrow { font-family: "IBM Plex Mono", monospace; font-size: 7.5pt; letter-spacing: 1pt; text-transform: uppercase; color: ${BRAND}; }
h1 { font-size: 26pt; line-height: 1.1; font-weight: 700; letter-spacing: -0.5pt; color: #09090b; margin-top: 3pt; }
.role { font-size: 11pt; color: #3f3f46; margin-top: 3pt; }
.contacts { display: flex; flex-wrap: wrap; gap: 3pt 12pt; margin-top: 7pt; font-family: "IBM Plex Mono", monospace; font-size: 8pt; color: #52525b; }
.mark { width: 54pt; height: 54pt; }

.facts { display: flex; border-bottom: 0.75pt solid #e4e4e7; }
.fact { flex: 1; padding: 8pt 0 8pt 10pt; border-left: 0.75pt solid #e4e4e7; }
.fact:first-child { padding-left: 0; border-left: 0; }
.fact .value { font-size: 15pt; font-weight: 600; color: #09090b; }
.fact .value span { color: ${BRAND}; }
.fact .label { font-family: "IBM Plex Mono", monospace; font-size: 7pt; color: #71717a; }

.section { margin-top: 16pt; }
.section-title { display: flex; align-items: baseline; gap: 7pt; padding-bottom: 5pt; margin-bottom: 9pt; border-bottom: 0.75pt solid #e4e4e7; break-after: avoid; }
.section-title .index { font-family: "IBM Plex Mono", monospace; font-size: 8pt; color: ${BRAND}; }
h2 { font-size: 14pt; font-weight: 600; letter-spacing: -0.2pt; color: #09090b; }

.intro { font-size: 11pt; line-height: 1.55; font-weight: 500; color: #09090b; }
.intro strong { color: ${BRAND}; }
.summary p + p { margin-top: 6pt; }

.pressjet { margin-top: 10pt; padding: 10pt 12pt; border: 0.75pt solid #fbc3b4; border-radius: 6pt; background-color: #fff7f4; break-inside: avoid; }
.pressjet .top { display: flex; justify-content: space-between; align-items: baseline; }
.pressjet .name { font-size: 12pt; font-weight: 600; color: #09090b; }
.pressjet .kicker { font-family: "IBM Plex Mono", monospace; font-size: 7pt; letter-spacing: 0.8pt; text-transform: uppercase; color: ${PRESSJET_ORANGE}; }
.pressjet .link { font-size: 8.5pt; font-weight: 600; color: ${PRESSJET_ORANGE}; }
.pressjet p { margin-top: 4pt; }
.pressjet .stats { display: flex; gap: 6pt; margin-top: 8pt; }
.pressjet .stat { flex: 1; padding: 5pt 7pt; border: 0.75pt solid #f4d6cd; border-radius: 4pt; background-color: #ffffff; }
.pressjet .stat .value { font-size: 11pt; font-weight: 600; color: #09090b; }
.pressjet .stat .label { font-family: "IBM Plex Mono", monospace; font-size: 6.5pt; color: #71717a; }

.job { padding-left: 12pt; border-left: 1pt solid #e4e4e7; padding-bottom: 10pt; }
.job.current { border-left-color: ${BRAND}; }
.job + .job { padding-top: 2pt; }
.job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; break-after: avoid; }
.job-title { font-size: 11pt; font-weight: 600; color: #09090b; }
.period { font-family: "IBM Plex Mono", monospace; font-size: 7.5pt; color: #71717a; }
.company { font-size: 9.5pt; color: #3f3f46; margin-top: 1pt; break-after: avoid; }
.company .type { font-family: "IBM Plex Mono", monospace; font-size: 7.5pt; color: #71717a; }
.points { margin: 4pt 0 0; padding: 0; }
.point { display: flex; gap: 6pt; margin-top: 2pt; }
.point .dash { color: ${BRAND}; }
.skills { display: flex; flex-wrap: wrap; gap: 3pt; margin-top: 5pt; }
.skill { padding: 0.5pt 5pt; border: 0.75pt solid #d4d4d8; border-radius: 8pt; font-family: "IBM Plex Mono", monospace; font-size: 6.5pt; color: #3f3f46; }

.stack-row { display: flex; gap: 10pt; padding: 4pt 0; border-bottom: 0.5pt solid #f4f4f5; break-inside: avoid; }
.stack-row .group { width: 86pt; font-family: "IBM Plex Mono", monospace; font-size: 7pt; letter-spacing: 0.6pt; text-transform: uppercase; color: #52525b; padding-top: 1.5pt; }
.stack-row .items { flex: 1; color: #27272a; }

.education-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; }
.muted { color: #52525b; }
`;

export function buildResumeHtml(profile: IProfile) {
  const sections = profile.sections;
  const email = atob(profile.email);
  const phone = atob(profile.phoneNumber);
  const companies = sections.experiences?.items ?? [];
  const roles = companies.reduce((count, company) => count + company.positions.length, 0);
  const years = Number(profile.dateUpdated.slice(0, 4)) - CAREER_START_YEAR;
  const techCount = sections.techStack?.items.length ?? 0;

  const [intro = "", ...paragraphs] = (sections.about?.content ?? "").split("\n\n");

  const jobs = companies
    .flatMap((company) =>
      company.positions.map((position) => {
        const current = Boolean(company.isCurrentEmployer && !position.employmentPeriod.end);
        const points = bullets(position.description)
          .map(
            (point) =>
              `<div class="point"><div class="dash">—</div><div>${escapeHtml(point)}</div></div>`
          )
          .join("");
        const skills = (position.skills ?? [])
          .map((skill) => `<div class="skill">${escapeHtml(skill)}</div>`)
          .join("");

        return `<div class="job${current ? " current" : ""}">
  <div class="job-head"><div class="job-title">${escapeHtml(position.title)}</div><div class="period">${escapeHtml(position.employmentPeriod.start)} — ${escapeHtml(position.employmentPeriod.end ?? "Present")}</div></div>
  <div class="company">${escapeHtml(company.companyName)}${position.employmentType ? ` <span class="type">· ${escapeHtml(position.employmentType)}</span>` : ""}</div>
  ${points ? `<div class="points">${points}</div>` : ""}
  ${skills ? `<div class="skills">${skills}</div>` : ""}
</div>`;
      })
    )
    .join("\n");

  const groups = new Map<string, string[]>();
  for (const item of sections.techStack?.items ?? []) {
    const group = item.categories[0] ?? "Other";
    groups.set(group, [...(groups.get(group) ?? []), item.title]);
  }
  const stack = [...groups.entries()]
    .map(
      ([group, titles]) =>
        `<div class="stack-row"><div class="group">${escapeHtml(group)}</div><div class="items">${titles.map(escapeHtml).join(", ")}</div></div>`
    )
    .join("\n");

  const education = (sections.educations?.items ?? [])
    .map((school) => {
      const degree = school.positions[0];
      if (!degree) return "";
      return `<div>
  <div class="education-head"><div class="job-title">${escapeHtml(degree.title)}</div><div class="period">${escapeHtml(degree.employmentPeriod.start)} — ${escapeHtml(degree.employmentPeriod.end ?? "Present")}</div></div>
  <div class="company">${escapeHtml(school.companyName)}${degree.location ? ` <span class="type">· ${escapeHtml(degree.location)}</span>` : ""}</div>
  <p class="muted" style="margin-top: 3pt">${escapeHtml(degree.description)}${degree.skills?.length ? ` Focus: ${degree.skills.map(escapeHtml).join(", ")}.` : ""}</p>
</div>`;
    })
    .join("\n");

  const pressjetStats = PRESSJET.facts
    .map(
      (fact) =>
        `<div class="stat"><div class="value">${fact.value}</div><div class="label">${fact.label}</div></div>`
    )
    .join("");

  let index = 0;
  const title = (name: string) =>
    `<div class="section-title"><span class="index">${String(++index).padStart(2, "0")}</span><h2>${name}</h2></div>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escapeHtml(profile.displayName)} · Résumé</title>
<style>${STYLES}</style>
</head>
<body>
<header class="header">
  <div class="who">
    <div class="eyebrow">Résumé</div>
    <h1>${escapeHtml(profile.displayName)}</h1>
    <div class="role">${escapeHtml(profile.jobTitle)}</div>
    <div class="contacts">
      <div>${escapeHtml(profile.address)}</div>
      <div><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></div>
      <div><a href="tel:${escapeHtml(phone)}">${escapeHtml(formatPhone(phone))}</a></div>
      <div><a href="${escapeHtml(profile.website)}">${escapeHtml(profile.website.replace(/^https?:\/\//, ""))}</a></div>
    </div>
  </div>
  ${LOGO_SVG}
</header>

<div class="facts">
  <div class="fact"><div class="value">${years}<span>+</span></div><div class="label">years building software</div></div>
  <div class="fact"><div class="value">${roles}</div><div class="label">roles across ${companies.length} companies</div></div>
  <div class="fact"><div class="value">${techCount}</div><div class="label">technologies in my stack</div></div>
  <div class="fact"><div class="value">B.Eng.</div><div class="label">telecommunications</div></div>
</div>

<section class="section summary">
  ${title(escapeHtml(sections.about?.name ?? "Summary"))}
  <p class="intro">${emphasis(intro)}</p>
  ${paragraphs.map((paragraph) => `<p>${emphasis(paragraph)}</p>`).join("\n")}
  <div class="pressjet">
    <div class="top">
      <div><div class="kicker">${PRESSJET.label}</div><div class="name">PressJet</div></div>
      <a class="link" href="${PRESSJET.url}">pressjet.dev</a>
    </div>
    <p>${escapeHtml(PRESSJET.description)}</p>
    <div class="stats">${pressjetStats}</div>
  </div>
</section>

<section class="section">
  ${title(escapeHtml(sections.experiences?.name ?? "Experience"))}
  ${jobs}
</section>

<section class="section">
  ${title(escapeHtml(sections.techStack?.name ?? "Tech Stack"))}
  ${stack}
</section>

<section class="section">
  ${title(escapeHtml(sections.educations?.name ?? "Education"))}
  ${education}
</section>
</body>
</html>`;
}
