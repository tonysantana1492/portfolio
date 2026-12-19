import { PRESSJET } from "@/content/pressjet";
import { CAREER_START_YEAR, type IProfile } from "@/content/profile";
import { formatPhone } from "@/lib/libphonenumber";

/**
 * Builds the résumé as print HTML for PressJet. It uses only what PressJet's print profile reads
 * (flex, tables, borders, `@page` margin boxes, embedded fonts), so the PDF renders without a
 * browser, and it is written as semantic HTML (headings, lists, a table, sections) because
 * PressJet's PDF/UA profile turns those elements into the PDF's tags.
 *
 * Decoration that must stay out of the tags (section numbers, list dashes, the logo) is drawn
 * as `aria-hidden` SVG: PressJet marks that as an artifact, while it tags any text it finds.
 * Flex items are block elements: PressJet merges sibling `<span>`s into one text run in a flex row.
 */

/** Text colors meet WCAG AA (4.5:1) on white and on the PressJet card. */
const BRAND = "#0369a1";
const PRESSJET_TEXT = "#c2410c";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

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

/** "09.2024" becomes "Sep 2024", the form résumé parsers read most reliably. */
function period(start: string, end?: string) {
  const format = (value: string) => {
    const [month, year] = value.split(".");
    const name = MONTHS[Number(month) - 1];
    return name && year
      ? `<time datetime="${year}-${month}">${name} ${year}</time>`
      : escapeHtml(value);
  };
  return `${format(start)} – ${end ? format(end) : "Present"}`;
}

/** Decoration drawn as SVG so the PDF marks it as an artifact instead of tagging it as text. */
function decoration(text: string, width: number, className: string) {
  return `<svg class="${className}" width="${width}pt" height="9pt" viewBox="0 0 ${width} 9" aria-hidden="true"><text x="0" y="7.5" font-family="IBM Plex Mono" font-size="8" fill="${BRAND}">${text}</text></svg>`;
}

const DASH = `<svg class="dash" width="7pt" height="9pt" viewBox="0 0 8 9" aria-hidden="true"><rect x="0" y="5" width="7" height="0.8" fill="${BRAND}"/></svg>`;

const LOGO_SVG = `<svg class="mark" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="18" y="20" width="64" height="14" rx="1.5" fill="#09090b"/>
  <path d="M43 34H57V84L50 77L43 84Z" fill="#0284c7"/>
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
h1, h2, h3, p, ul { margin: 0; padding: 0; }
ul { list-style: none; }
h3 { font-size: 11pt; font-weight: 600; color: #09090b; }
strong { font-weight: 600; color: #09090b; }
a { color: inherit; text-decoration: none; }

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
.value { font-size: 15pt; line-height: 1.35; font-weight: 600; color: #09090b; }
.value .accent { color: ${BRAND}; }
.label { font-family: "IBM Plex Mono", monospace; font-size: 7pt; color: #71717a; }

.section { margin-top: 16pt; }
.section-title { display: flex; align-items: center; gap: 7pt; padding-bottom: 5pt; margin-bottom: 9pt; border-bottom: 0.75pt solid #e4e4e7; break-after: avoid; }
h2 { font-size: 14pt; font-weight: 600; letter-spacing: -0.2pt; color: #09090b; }

.intro { font-size: 11pt; line-height: 1.55; font-weight: 500; color: #09090b; }
.intro strong { color: ${BRAND}; }
.summary p + p { margin-top: 6pt; }

.pressjet { margin-top: 10pt; padding: 10pt 12pt; border: 0.75pt solid #fbc3b4; border-radius: 6pt; background-color: #fff7f4; break-inside: avoid; }
.pressjet .top { display: flex; justify-content: space-between; align-items: baseline; }
.pressjet h3 { font-size: 12pt; }
.pressjet .kicker { font-family: "IBM Plex Mono", monospace; font-size: 7pt; letter-spacing: 0.8pt; text-transform: uppercase; color: ${PRESSJET_TEXT}; }
.pressjet .link { font-size: 8.5pt; font-weight: 600; color: ${PRESSJET_TEXT}; }
.pressjet .about { margin-top: 4pt; }
.pressjet .stats { display: flex; gap: 6pt; margin-top: 8pt; }
.pressjet .stat { flex: 1; padding: 5pt 7pt; border: 0.75pt solid #f4d6cd; border-radius: 4pt; background-color: #ffffff; }
.pressjet .stat .value { font-size: 11pt; }

.job { padding-left: 12pt; border-left: 1pt solid #e4e4e7; padding-bottom: 10pt; }
.job.current { border-left-color: #0284c7; }
.job + .job { padding-top: 2pt; }
.job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; break-after: avoid; }
.period { font-family: "IBM Plex Mono", monospace; font-size: 7.5pt; color: #71717a; }
.company { font-size: 9.5pt; color: #3f3f46; margin-top: 1pt; break-after: avoid; }
.company .type { font-family: "IBM Plex Mono", monospace; font-size: 7.5pt; color: #71717a; }
.points { margin-top: 4pt; }
.point { display: flex; gap: 6pt; margin-top: 2pt; }
.point .dash { flex: none; margin-top: 1.5pt; }
.point p { flex: 1; }
.skills { display: flex; flex-wrap: wrap; gap: 3pt; margin-top: 5pt; }
.skill { padding: 0 4pt; line-height: 1.45; border: 0.75pt solid #d4d4d8; border-radius: 8pt; font-family: "IBM Plex Mono", monospace; font-size: 7pt; color: #3f3f46; }

.stack { width: 100%; border-collapse: collapse; }
.stack th, .stack td { padding: 3.5pt 0; border-bottom: 0.5pt solid #f4f4f5; vertical-align: top; text-align: left; }
.stack th { width: 86pt; padding-right: 10pt; padding-top: 5pt; font-family: "IBM Plex Mono", monospace; font-size: 7pt; font-weight: 400; letter-spacing: 0.6pt; text-transform: uppercase; color: #52525b; }
.stack td { color: #27272a; }

.muted { color: #52525b; }
.education .about { margin-top: 3pt; }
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

  const list = (className: string, items: string[]) =>
    items.length ? `<ul class="${className}">${items.join("")}</ul>` : "";

  const jobs = companies
    .flatMap((company) =>
      company.positions.map((position) => {
        const current = Boolean(company.isCurrentEmployer && !position.employmentPeriod.end);
        const points = bullets(position.description).map(
          (point) => `<li class="point">${DASH}<p>${escapeHtml(point)}</p></li>`
        );
        const skills = (position.skills ?? []).map(
          (skill) => `<li class="skill">${escapeHtml(skill)}</li>`
        );

        return `<article class="job${current ? " current" : ""}">
  <div class="job-head"><h3>${escapeHtml(position.title)}</h3><p class="period">${period(position.employmentPeriod.start, position.employmentPeriod.end)}</p></div>
  <p class="company">${escapeHtml(company.companyName)}${position.employmentType ? ` <span class="type">· ${escapeHtml(position.employmentType)}</span>` : ""}</p>
  ${list("points", points)}
  ${list("skills", skills)}
</article>`;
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
        `<tr><th scope="row">${escapeHtml(group)}</th><td>${titles.map(escapeHtml).join(", ")}</td></tr>`
    )
    .join("\n");

  const education = (sections.educations?.items ?? [])
    .map((school) => {
      const degree = school.positions[0];
      if (!degree) return "";
      return `<article class="education">
  <div class="job-head"><h3>${escapeHtml(degree.title)}</h3><p class="period">${period(degree.employmentPeriod.start, degree.employmentPeriod.end)}</p></div>
  <p class="company">${escapeHtml(school.companyName)}${degree.location ? ` <span class="type">· ${escapeHtml(degree.location)}</span>` : ""}</p>
  <p class="about muted">${escapeHtml(degree.description)}${degree.skills?.length ? ` Focus: ${degree.skills.map(escapeHtml).join(", ")}.` : ""}</p>
</article>`;
    })
    .join("\n");

  const fact = (className: string, value: string, label: string) =>
    `<li class="${className}"><p><span class="value">${value}</span><br><span class="label">${label}</span></p></li>`;

  const facts = [
    fact("fact", `${years}<span class="accent">+</span>`, "years in technology"),
    fact("fact", String(roles), `roles across ${companies.length} companies`),
    fact("fact", String(techCount), "technologies in my stack"),
    fact("fact", "B.Eng.", "telecommunications"),
  ];
  const pressjetStats = PRESSJET.facts.map((item) =>
    fact("stat", escapeHtml(item.value), escapeHtml(item.label))
  );

  let index = 0;
  const title = (name: string) =>
    `<div class="section-title">${decoration(String(++index).padStart(2, "0"), 10, "index")}<h2>${name}</h2></div>`;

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
    <p class="eyebrow">Résumé</p>
    <h1>${escapeHtml(profile.displayName)}</h1>
    <p class="role">${escapeHtml(profile.jobTitle)}</p>
    <ul class="contacts">
      <li>${escapeHtml(profile.address)}</li>
      <li><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></li>
      <li><a href="tel:${escapeHtml(phone)}">${escapeHtml(formatPhone(phone))}</a></li>
      <li><a href="${escapeHtml(profile.website)}">${escapeHtml(profile.website.replace(/^https?:\/\//, ""))}</a></li>
    </ul>
  </div>
  ${LOGO_SVG}
</header>

${list("facts", facts)}

<section class="section summary">
  ${title(escapeHtml(sections.about?.name ?? "Summary"))}
  <p class="intro">${emphasis(intro)}</p>
  ${paragraphs.map((paragraph) => `<p>${emphasis(paragraph)}</p>`).join("\n")}
  <section class="pressjet">
    <div class="top">
      <div><p class="kicker">${PRESSJET.label}</p><h3>PressJet</h3></div>
      <p class="link"><a href="${PRESSJET.url}">pressjet.dev</a></p>
    </div>
    <p class="about">${escapeHtml(PRESSJET.description)}</p>
    ${list("stats", pressjetStats)}
  </section>
</section>

<section class="section">
  ${title(escapeHtml(sections.experiences?.name ?? "Experience"))}
  ${jobs}
</section>

<section class="section">
  ${title(escapeHtml(sections.techStack?.name ?? "Tech Stack"))}
  <table class="stack"><tbody>
${stack}
  </tbody></table>
</section>

<section class="section">
  ${title(escapeHtml(sections.educations?.name ?? "Education"))}
  ${education}
</section>
</body>
</html>`;
}
