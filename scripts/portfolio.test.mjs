import { POST as answerDemo } from "../src/app/api/notification-demo/route.ts";
import { normalizeContributions } from "../src/content/activity-data.ts";
import {
  groupSkills,
  OPEN_SOURCE_PACKAGES,
  PRESSJET_MEMORY_BENCHMARK,
  PRESSJET_TIME_BENCHMARK,
  PROFILE,
  resumeProjects,
  resumeSummary,
} from "../src/content/profile.ts";
import { series, studies } from "../src/content/studies.ts";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";

test("The public résumé selects only reviewed projects", () => {
  assert.equal(PROFILE.jobTitle, "Senior Software Engineer & Product Builder");
  assert.deepEqual(
    resumeProjects(PROFILE).map((p) => p.id),
    ["pressjet", "sonner-ssr"]
  );
  assert.doesNotMatch(resumeSummary(PROFILE), /Hauler|English|FCE|Spanish/i);
  assert.ok(PROFILE.sections.projects.items.every((p) => p.status));
});

test("Every study and series points to an existing article", () => {
  for (const slugs of Object.values(series)) {
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) assert.ok(existsSync(`src/content/blog/${slug}.mdx`), slug);
  }
  for (const slug of Object.keys(studies))
    assert.ok(Object.values(series).flat().includes(slug), slug);
});

test("Published covers and article cross-links resolve locally", () => {
  const dir = "src/content/blog/";
  for (const filename of readdirSync(dir).filter((f) => f.endsWith(".mdx"))) {
    const source = readFileSync(dir + filename, "utf8");
    const cover = source.match(/^image: (\/\S+)$/m)?.[1];
    if (cover) assert.ok(existsSync(`public${cover}`), cover);
    for (const [, slug] of source.matchAll(/\]\(\/blog\/([a-z0-9-]+)[)#]/g))
      assert.ok(existsSync(`${dir + slug}.mdx`), `${filename} → ${slug}`);
  }
});

test("Skill groups preserve each skill once and link to published examples", () => {
  const groups = groupSkills(PROFILE);
  assert.equal(groups[0].key, "AI");
  const expected = PROFILE.sections.techStack.items.map(({ key }) => key).sort();
  const actual = groups.flatMap(({ items }) => items.map(({ key }) => key)).sort();
  assert.deepEqual(actual, expected);
  assert.equal(new Set(actual).size, actual.length);
  for (const { article, items } of groups) {
    assert.ok(existsSync(`src/content/blog/${article}.mdx`), article);
    for (const item of items) assert.equal(new URL(item.href).protocol, "https:");
  }
});

test("Career highlights appear in the shared summary without unpublished projects", () => {
  const summary = resumeSummary(PROFILE);
  assert.match(summary, /OfficePuzzle/);
  assert.match(summary, /Senior Software Engineer and Product Builder/);
  assert.match(summary, /8\+ years of experience/);
  assert.match(summary, /shared AI platform for healthcare/);
  assert.match(summary, /PressJet/);
  assert.match(summary, /clinical documentation, payments, workforce management and identity/);
  assert.doesNotMatch(summary, /Hauler Network|FCE English/);
});

test("Public projects include both package snapshots and omit Hauler Network", () => {
  const projects = PROFILE.sections.projects.items;
  assert.ok(!projects.some(({ id }) => id === "hauler-network"));
  assert.deepEqual(
    OPEN_SOURCE_PACKAGES.map(({ name }) => name),
    ["sonner-ssr", "tsscmp-js"]
  );
  for (const pkg of OPEN_SOURCE_PACKAGES) {
    const project = projects.find(({ id }) => id === pkg.name);
    assert.equal(project.status, "Released");
    assert.equal(project.link, pkg.website ?? pkg.repository);
    assert.ok(project.description.includes(pkg.version));
    assert.ok(project.resources.some(({ href }) => href === pkg.npm));
    assert.ok(project.resources.some(({ href }) => href === pkg.demo));
    if (project.logo) assert.ok(existsSync("public" + project.logo));
  }
});

test("Public contribution data is deduplicated, sorted and validated without invented counts", () => {
  const days = normalizeContributions([
    { date: "2026-12-03", count: 9 },
    { date: "2026-12-01", count: 0 },
    { date: "2026-12-02", count: 3 },
    { date: "2026-12-02", count: 5 },
    { date: "2026-02-30", count: 4 },
    { date: "2026-12-04", count: -1 },
    { date: "2026-12-05", count: "2" },
    null,
  ]);
  assert.deepEqual(
    days.map(({ date, count }) => [date, count]),
    [
      ["2026-12-01", 0],
      ["2026-12-02", 5],
      ["2026-12-03", 9],
    ]
  );
  assert.equal(days[0].level, 0);
  assert.ok(days.slice(1).every(({ level }) => level >= 1 && level <= 4));
  assert.deepEqual(normalizeContributions({}), []);
});

test("The approval demo answers a decision and rejects anything else", async () => {
  const send = (body) =>
    answerDemo(new Request("http://localhost/api/notification-demo", { method: "POST", body }));

  const approved = await send(JSON.stringify({ decision: "approve" }));
  assert.equal(approved.headers.get("cache-control"), "no-store");
  assert.equal((await approved.json()).published, true);
  assert.equal((await (await send('{"decision":"reject"}')).json()).published, false);
  for (const body of ['{"decision":"other"}', "null", "not json"])
    assert.equal((await send(body)).status, 400);
});

test("OfficePuzzle experience has concise homepage and complete résumé descriptions", () => {
  const position = PROFILE.sections.experiences.items.find(({ id }) => id === "officepuzzle")
    .positions[0];
  assert.equal(position.description.split("\n").length, 7);
  assert.equal(position.homeDescription.split("\n").length, 4);
  assert.match(position.description, /143-case AI evaluation framework/);
  assert.match(position.description, /19 Model Context Protocol \(MCP\) tools/);
  assert.match(position.description, /human-in-the-loop approvals/);
  assert.match(position.description, /per-tenant usage metering/);
  assert.match(position.description, /tenant isolation/);
  assert.doesNotMatch(position.description, /XSS|API tokens/);
  assert.match(position.homeDescription, /19 MCP tools/);
  const groups = groupSkills(PROFILE);
  for (const [key, titles] of [
    ["Languages", ["PHP"]],
    ["Backend", ["Symfony", "Doctrine"]],
    ["Architecture", ["Multi-tenant systems", "SAML", "OpenID Connect"]],
  ]) {
    const group = groups.find((item) => item.key === key);
    for (const title of titles)
      assert.ok(
        group.items.some((item) => item.title === title),
        title
      );
  }
});

test("Homepage benchmark is scoped and consistent with the PressJet résumé evidence", () => {
  assert.equal(PRESSJET_MEMORY_BENCHMARK.value, `${Math.round((1 - 22.4 / 569.2) * 100)}%`);
  assert.match(PRESSJET_MEMORY_BENCHMARK.label, /median peak memory vs\. Gotenberg/);
  assert.match(PRESSJET_MEMORY_BENCHMARK.label, /47 pages/);
  const pressjet = resumeProjects(PROFILE).find(({ id }) => id === "pressjet");
  assert.ok(
    pressjet.resumeHighlights.some((item) => item.includes(PRESSJET_MEMORY_BENCHMARK.value))
  );
});

test("tsscmp-js uses the library homepage and its own logo", () => {
  const project = PROFILE.sections.projects.items.find(({ id }) => id === "tsscmp-js");
  assert.equal(project.link, "https://tonysantana1492.github.io/tsscmp-js/");
  assert.equal(project.logo, "/images/projects/tsscmp-js.svg");
  assert.ok(
    project.resources.some(({ href }) => href === "https://github.com/tonysantana1492/tsscmp-js")
  );
});

test("Homepage time reduction uses the published HTML invoice benchmark", () => {
  const article = readFileSync("src/content/blog/benchmarking-pdf-renderers.mdx", "utf8");
  assert.ok(article.includes("**PressJet (HTML)** | **108.21 ms**"));
  assert.ok(article.includes("Gotenberg | 536.87 ms"));
  assert.equal(PRESSJET_TIME_BENCHMARK.value, `${Math.round((1 - 108.21 / 536.87) * 100)}%`);
  assert.match(PRESSJET_TIME_BENCHMARK.label, /PressJet vs\. Gotenberg .*17-page HTML invoice/);
});
