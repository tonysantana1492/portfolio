import { type IProfile, resumeProjects } from "@/content/profile";
import { formatPhone } from "@/lib/libphonenumber";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function escapeHtml(text = "") {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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

const STYLES = `
@page { size: A4; margin: 15mm 18mm; }
body { margin: 0; font-family: "IBM Plex Sans", sans-serif; font-size: 11pt; line-height: 1.44; color: #222831; }
h1, h2, h3, p, ul { margin: 0; padding: 0; }
header, header p, h1 { text-align: center; }
h1 { font-size: 23pt; line-height: 1.15; font-weight: 700; }
.role { font-size: 12pt; margin: 3pt 0; font-weight: 600; }
a { color: #154b71; text-decoration: underline; }
h2 { margin: 13pt 0 6pt; padding-bottom: 2pt; font-size: 14pt; border-bottom: 0.8pt solid #52606e; break-after: avoid; }
h3 { font-size: 11pt; }
strong, h2, h3 { font-weight: 600; }
article { break-inside: avoid; }
article + article { margin-top: 13pt; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 6pt; }
.date { font-size: 10pt; color: #374151; }
ul { list-style: none; }
li { display: flex; margin-top: 3pt; padding-left: 8pt; gap: 6pt; }
li p { flex: 1; }
.tools { margin: 6pt 0 0 19pt; font-size: 10pt; }
.skill { margin-top: 3pt; font-size: 10.5pt; }
`;

function link(href: string, text: string) {
  return `<a href="${escapeHtml(href)}">${escapeHtml(text)}</a>`;
}

function list(items: string[]) {
  if (!items.length) return "";
  return `<ul>${items.map((item) => `<li><svg aria-hidden="true" width="5pt" height="12pt" viewBox="0 0 5 12"><circle cx="2.5" cy="7" r="1.45" fill="#222831"/></svg><p>${item}</p></li>`).join("")}</ul>`;
}

export function buildResumeHtml(profile: IProfile) {
  const { sections } = profile;
  const phone = atob(profile.phoneNumber);
  const email = atob(profile.email);
  const contacts = [
    profile.linkedinUserName && `linkedin.com/in/${profile.linkedinUserName}`,
    `github.com/${profile.githubUserName}`,
  ]
    .filter((v): v is string => Boolean(v))
    .map((v) => link("https://" + v, v));
  contacts.splice(1, 0, escapeHtml(formatPhone(phone)));
  const jobs = (sections.experiences?.items ?? []).flatMap((company) =>
    company.positions.map((position) => {
      const dates = position.employmentPeriod;
      const skills = position.skills?.map(escapeHtml).join(", ");
      return `<article>
<div class="row"><h3>${escapeHtml(company.companyName)}</h3><p class="date">${period(dates.start, dates.end)}</p></div>
<p><strong>${escapeHtml(position.title)}</strong></p>
${list(bullets(position.description).map(escapeHtml))}
${skills ? `<p class="tools"><strong>Technologies and tools used:</strong> ${skills}</p>` : ""}
</article>`;
    })
  );
  const education = (sections.educations?.items ?? []).flatMap((school) =>
    school.positions.map(
      (degree) => `<article>
<div class="row"><h3>${escapeHtml((degree.description || degree.title).replace(/\.$/, ""))}</h3><p class="date">${period(degree.employmentPeriod.start, degree.employmentPeriod.end)}</p></div>
<p>${[school.companyName, degree.location]
        .filter(Boolean)
        .map((v) => escapeHtml(v))
        .join(", ")}</p></article>`
    )
  );
  const projects = resumeProjects(profile).map(
    (project) =>
      `<article><h3>${escapeHtml(project.title)} · ${link(project.link, project.link.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</h3><p>${escapeHtml(project.resumeDescription)}</p></article>`
  );
  const groups = new Map<string, string[]>();
  for (const item of sections.techStack?.items ?? []) {
    const category = item.categories[0] ?? "Other";
    groups.set(category, [...(groups.get(category) ?? []), item.title]);
  }
  const skills = Array.from(
    groups,
    ([group, items]) =>
      `<p class="skill"><strong>${escapeHtml(group === "Languages" ? "Programming languages" : group)}:</strong> ${items.map(escapeHtml).join(", ")}</p>`
  );
  return `<!doctype html>
<html lang="en-US">
<head><meta charset="utf-8"><title>${escapeHtml(profile.displayName)} - Résumé</title><style>${STYLES}</style></head>
<body>
<header>
<h1>${escapeHtml(profile.displayName)}</h1>
<p class="role">${escapeHtml(profile.jobTitle)}</p>
<p>${contacts.join(" · ")}</p>
<p>${escapeHtml(email)} · ${link(profile.website, profile.website.replace(/^https?:\/\//, ""))}</p>
</header>
<section><h2>Summary</h2><p>${escapeHtml(profile.resume.summary)}</p></section>
<section><h2>Education</h2>${education.join("")}</section>
<section><h2>Experience</h2>${jobs.join("")}</section>
${projects.length ? `<section><h2>Selected Projects</h2>${projects.join("")}</section>` : ""}
<section><h2>Skills</h2>${skills.join("")}</section>
<section><h2>Languages</h2><p>${profile.resume.languages.map(escapeHtml).join(" · ")}</p></section>
<section><h2>Certifications</h2>${list(profile.resume.credentials.map(({ name, url }) => escapeHtml(name) + (url ? " " + link(url, url) : "")))}</section>
</body></html>`;
}
