import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { PRESSJET } from "../src/content/pressjet.ts";
import {
  CAREER_IMPACT,
  CAREER_START_YEAR,
  ENGINEERING_FOCUS,
  FEATURED_ARTICLES,
  groupSkills,
  OPEN_SOURCE_PACKAGES,
  PRESSJET_MEMORY_BENCHMARK,
  PRESSJET_TIME_BENCHMARK,
  PROFILE,
} from "../src/content/profile.ts";
import { TECH_ICONS } from "../src/content/tech-icons.ts";
import { getAllPosts } from "../src/services/blog.ts";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CodeXml,
  Cpu,
  FileText,
  Github,
  Globe,
  Layers,
  Mail,
} from "lucide-react";

const root = fileURLToPath(new URL("../", import.meta.url));
process.chdir(root);
const check = process.argv.includes("--check");
const iconDir = "docs/readme/icons";
const output = new Map();
const site = PROFILE.website.replace(/\/$/, "");

function html(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function url(value) {
  const target = new URL(value, site + "/");
  if (target.protocol !== "https:") throw new Error("Expected HTTPS link: " + value);
  return target.href;
}

function link(title, href) {
  return `[${title.replaceAll("[", "\\[").replaceAll("]", "\\]")}](${url(href)})`;
}

function asset(value) {
  if (!value.startsWith("/images/") || value.includes("..")) {
    throw new Error("README images must use checked-in website assets: " + value);
  }
  const path = "public" + value;
  if (!existsSync(resolve(root, path))) throw new Error("Missing website image: " + path);
  return path;
}

function image(path, alt, width) {
  return `<img src="${html(path)}" alt="${html(alt)}" width="${width}" />`;
}

function linkedImage(path, alt, href, width) {
  return `<a href="${html(url(href))}">${image(path, alt, width)}</a>`;
}

function techIcon(tech) {
  const icon = TECH_ICONS[tech.key];
  if (!icon) return "";
  if (!/^[a-z0-9-]+$/.test(tech.key)) throw new Error("Invalid technology key: " + tech.key);
  const path = `${iconDir}/${tech.key}.svg`;
  const color = icon.color === "currentColor" ? "#71717a" : icon.color;
  output.set(
    path,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>${html(tech.title)}</title><path d="${html(icon.path)}" fill="${html(color)}" fill-rule="${icon.fillRule ?? "nonzero"}"/></svg>\n`
  );
  return image(path, "", 18) + " ";
}

function period(value) {
  return `${value.start} – ${value.end ?? "Present"}`;
}

// Standalone badges use only local SVG artwork, including in GitHub's image proxy.
function badge(key, label, href, icon, color, hint = label, value = "") {
  const path = `${iconDir}/badge-${key.toLowerCase().replace(/[^a-z0-9-]+/g, "-")}.svg`;
  const measure = (text) =>
    Math.ceil(
      [...text].reduce(
        (sum, c) =>
          sum + (/[ilI .]/.test(c) ? 3.6 : /[mwMW@]/.test(c) ? 10.5 : /[A-Z]/.test(c) ? 8.6 : 7.1),
        0
      )
    );
  const left = measure(label) + (icon ? 37 : 16);
  const width = left + (value ? measure(value) + 26 : 0);
  const symbol = icon
    ? renderToStaticMarkup(
        createElement(icon, {
          x: 7,
          y: 5,
          size: 16,
          color: key === "website" ? "#38c9ff" : "#fff",
          strokeWidth: 2.2,
        })
      )
    : "";
  const text = (x, content) => `<text x="${x}" y="18" fill="#fff">${html(content)}</text>`;
  output.set(
    path,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="26" viewBox="0 0 ${width} 26">
<title>${html(value ? label + " " + value : label)}</title>
<defs>
<linearGradient id="shine" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-opacity=".1"/></linearGradient>
<clipPath id="round"><rect width="${width}" height="26" rx="3"/></clipPath>
</defs>
<g clip-path="url(#round)">
<rect width="${width}" height="26" fill="${value ? "#505050" : color}"/>
${value ? `<rect x="${left}" width="${width - left}" height="26" fill="${color}"/>` : ""}
<rect width="${width}" height="26" fill="url(#shine)"/>
</g>
${symbol}
<g font-family="Verdana,DejaVu Sans,sans-serif" font-size="13" text-anchor="middle">
${text((left + (icon ? 20 : 0)) / 2, label)}
${value ? text((left + width) / 2, value) : ""}
</g>
</svg>\n`
  );
  const target = key === "email" ? "mailto:" + value : url(href);
  return `<a href="${html(target)}" title="${html(hint)}">${image(path, value ? label + " " + value : label, width)}</a>`;
}

const email = atob(PROFILE.email);
const contactBadges = [
  badge("website", "Website", site, Globe, "#6366f1", "Website", new URL(site).hostname),
  ...["LinkedIn", "GitHub"].flatMap((label) => {
    const social = PROFILE.sections.socialLinks.items.find((item) => item.title === label);
    if (!social) return [];
    const handle = new URL(social.href).pathname.split("/").filter(Boolean).at(-1);
    return [
      badge(
        "social-" + label,
        label,
        social.href,
        label === "GitHub" ? Github : null,
        label === "GitHub" ? "#181717" : "#0a66c2",
        label,
        handle
      ),
    ];
  }),
  badge("email", "Email", "", Mail, "#d14836", "Email", email),
];

const socialStyles = {
  X: [ArrowUpRight, "#17191d"],
  DEV: [CodeXml, "#293446"],
};
const focusStyles = {
  ai: [BrainCircuit, "#075985"],
  documents: [Cpu, "#115e59"],
  platforms: [Layers, "#394b80"],
};

const sections = PROFILE.sections;
const posts = getAllPosts();
const lines = [
  "<!-- Generated by scripts/sync-readme.mjs. Edit the portfolio content sources instead. -->",
  "",
  '<div align="center">',
  "",
  linkedImage(asset(PROFILE.avatar), PROFILE.displayName, site, 112),
  "",
  `# ${PROFILE.displayName}`,
  "",
  `**${PROFILE.jobTitle}**`,
  "",
  `${PROFILE.address} | In technology since ${CAREER_START_YEAR}`,
  "",
  contactBadges.join(" "),
  "",
  ENGINEERING_FOCUS.map((area) => {
    if (!posts.some((post) => post.slug === area.article))
      throw new Error("Missing article: " + area.article);
    const [icon, color] = focusStyles[area.key] ?? [ArrowUpRight, "#163955"];
    return badge(area.key, area.title, "/blog/" + area.article, icon, color, area.text);
  }).join(" "),
  "",
  "</div>",
  "",
  `## ${sections.about.name}`,
  "",
  sections.about.content,
  "",
  [CAREER_IMPACT.deployment, PRESSJET_MEMORY_BENCHMARK, PRESSJET_TIME_BENCHMARK]
    .map((fact) => `**${fact.value}** ${fact.label}`)
    .join(" &nbsp; | &nbsp; "),
  "",
  `## ${sections.projects.name}`,
  "",
];

for (const project of sections.projects.items) {
  lines.push(
    `### ${link(project.title, project.link)}`,
    "",
    linkedImage(asset(project.logo ?? "/images/logo.svg"), project.title, project.link, 44),
    "",
    `*${period(project.period)}${project.status ? " · " + project.status : ""}*`,
    "",
    project.description ?? "",
    "",
    ...(project.id === "pressjet"
      ? [
          "<details><summary>PressJet benchmarks and capabilities</summary>",
          "",
          PRESSJET.description,
          "",
          "| Measurement | Result |",
          "| --- | --- |",
          ...PRESSJET.facts.map((fact) => `| ${fact.label} | **${fact.value}** |`),
          "",
          "</details>",
          "",
        ]
      : []),
    ...(project.resources?.length
      ? [
          project.resources
            .map(({ label, href }) => link(label.replace(/ [↗→]$/, ""), href))
            .join(" · "),
          "",
        ]
      : []),
    project.skills.map((skill) => "`" + skill + "`").join(" "),
    ""
  );
}

lines.push("## Open source", "");
for (const pkg of OPEN_SOURCE_PACKAGES) {
  lines.push(
    `- **${link(pkg.title, pkg.name === "tsscmp-js" ? pkg.website : pkg.repository)}** · ${link("npm", pkg.npm)} · ${pkg.license} · v${pkg.version} (${pkg.date}): ${pkg.description}`
  );
}
lines.push("", "");
lines.push("## Experience", "");
for (const company of sections.experiences.items) {
  lines.push(`### ${company.companyName}`, "");
  if (company.companyLogo)
    lines.push(image(asset(company.companyLogo), company.companyName, 36), "");
  for (const position of company.positions) {
    lines.push(
      `**${position.title}** · ${period(position.employmentPeriod)}`,
      "",
      position.description ?? "",
      ""
    );
  }
}

lines.push(
  "",
  "## Writing",
  "",
  `${posts.length} articles · ${link("Browse the blog", "/blog")}`,
  ""
);
const featured = FEATURED_ARTICLES.map((slug) => {
  const post = posts.find((item) => item.slug === slug);
  if (!post) throw new Error(`Missing featured article: ${slug}`);
  return post;
});
for (const post of featured.slice(0, 3)) {
  const href = `/blog/${post.slug}`;
  lines.push(`### ${link(post.metadata.title, href)}`, "");
  if (post.metadata.image)
    lines.push(linkedImage(asset(post.metadata.image), post.metadata.title, href, 480), "");
  lines.push(post.metadata.description, "");
}
lines.push("<details>", "<summary>All articles</summary>", "");
for (const post of posts) {
  // Validate every cover, even when only the first three are rendered.
  if (post.metadata.image) asset(post.metadata.image);
  lines.push(`- ${link(post.metadata.title, `/blog/${post.slug}`)}`);
}
lines.push("", "</details>", "", "## Education", "");
for (const school of sections.educations.items) {
  lines.push(`**${school.companyName}**`, "");
  for (const position of school.positions) {
    lines.push(`- ${position.title} · ${period(position.employmentPeriod)}`);
  }
  lines.push("");
}
lines.push("<details>", "<summary>Technical skills from the résumé</summary>", "");
lines.push("| Area | Technologies |", "| --- | --- |");
for (const { label: category, items: technologies } of groupSkills(PROFILE)) {
  lines.push(
    `| ${category} | ${technologies.map((tech) => techIcon(tech) + link(tech.title, tech.href)).join(" · ")} |`
  );
}

lines.push("", "</details>", "", "## Development", "");
lines.push(
  "<details>",
  "<summary>Local setup and quality checks</summary>",
  "",
  "Prerequisites: Node.js 24 and pnpm 10. No private credentials are needed to build the portfolio or generate the résumé.",
  "",
  "```sh",
  "pnpm install --frozen-lockfile",
  "pnpm dev",
  "```",
  "",
  "Open [localhost:3000](http://localhost:3000).",
  "",
  "```sh",
  "pnpm check          # Lint, TypeScript, tests and README synchronization",
  "pnpm build          # Production build",
  "pnpm start          # Serve the production build",
  "```",
  "",
  "- [Content and résumé maintenance](docs/readme-sync.md)",
  "- [Engineering checks and architecture](docs/engineering-review.md)",
  "",
  "</details>",
  ""
);

lines.push(
  "---",
  "",
  '<div align="center">',
  "",
  [
    badge("blog", "Blog", "/blog", BookOpen, "#163955"),
    badge("resume", "Résumé", `/resume/${PROFILE.resume.slug}`, FileText, "#163955"),
    ...sections.socialLinks.items
      .filter((social) => !["LinkedIn", "GitHub"].includes(social.title))
      .map((social) => {
        const [icon, color] = socialStyles[social.title] ?? [ArrowUpRight, "#163955"];
        return badge("social-" + social.title, social.title, social.href, icon, color);
      }),
  ].join(" "),
  "",
  "</div>",
  "",
  "<!-- Maintenance: docs/readme-sync.md -->",
  ""
);
output.set("README.md", lines.join("\n"));

const stale = [];
for (const [path, content] of output) {
  if (existsSync(path) && readFileSync(path, "utf8") === content) continue;
  if (check) stale.push(path);
  else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
}
if (existsSync(iconDir)) {
  for (const file of readdirSync(iconDir)) {
    const path = `${iconDir}/${file}`;
    if (!file.endsWith(".svg") || output.has(path)) continue;
    if (check) stale.push(path);
    else rmSync(path);
  }
}
if (stale.length) {
  console.error("README is out of sync. Run pnpm readme:sync.\n" + stale.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `README ${check ? "verified" : "generated"}: ${sections.projects.items.length} projects, ${sections.techStack.items.length} technologies, ${posts.length} articles.`
  );
}
