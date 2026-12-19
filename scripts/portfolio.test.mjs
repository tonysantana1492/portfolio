import { groupSkills, PROFILE, resumeProjects, resumeSummary } from "../src/content/profile.ts";
import { series, studies } from "../src/content/studies.ts";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";

test("The public résumé selects only reviewed projects", () => {
  assert.equal(PROFILE.jobTitle, "Senior Software Engineer & Product Builder");
  assert.deepEqual(
    resumeProjects(PROFILE).map((p) => p.id),
    ["pressjet"]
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
  assert.match(summary, /PressJet/);
  assert.match(summary, /2018/);
  assert.doesNotMatch(summary, /Hauler Network|FCE English/);
});
