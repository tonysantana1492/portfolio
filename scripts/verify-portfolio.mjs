import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import matter from "gray-matter";
import { JSDOM } from "jsdom";

const output = ".next/server/app/";
const read = (path) => readFileSync(output + path, "utf8");
const html = (path) => new JSDOM(read(path + ".html")).window.document;
const articles = readdirSync("src/content/blog")
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.slice(0, -4));
const sitemap = read("sitemap.xml.body"),
  rss = read("blog/rss.body"),
  llms = read("llms.txt.body");
const home = html("index"),
  index = html("blog");
const base = new URL(home.querySelector('link[rel="canonical"]').href);
const topics = new Set();
const pages = ["index", "blog", "resume/tony-santana", ...articles.map((slug) => "blog/" + slug)];
for (const path of pages) {
  const doc = html(path);
  const route = path === "index" ? "/" : "/" + path;
  assert.equal(doc.querySelectorAll("main h1").length, 1, path + " needs a single main heading");
  assert.equal(doc.querySelectorAll('meta[name="description"]').length, 1, path + " description");
  assert.equal(
    doc.querySelector('link[rel="canonical"]')?.href,
    new URL(route, base).href,
    path + " canonical"
  );
  assert.equal(doc.querySelectorAll("img:not([alt])").length, 0, path + " missing alt");
  for (const node of doc.querySelectorAll("button, a[href],input:not([type=hidden]),select")) {
    assert(
      node.textContent.trim() ||
        node.getAttribute("aria-label") ||
        node.getAttribute("aria-labelledby") ||
        node.querySelector("img[alt]") ||
        node.labels?.length,
      path + " unlabeled control " + node.outerHTML.slice(0, 145)
    );
  }
  for (const a of doc.querySelectorAll("a[href]")) {
    const url = new URL(a.getAttribute("href"), new URL(route, base));
    if (url.origin !== base.origin) continue;
    if (url.pathname === "/" && url.hash)
      assert(
        home.getElementById(decodeURIComponent(url.hash.slice(1))),
        "Missing anchor " + url.href
      );
    if (url.pathname.startsWith("/blog/") && url.pathname !== "/blog/rss")
      assert(
        articles.includes(url.pathname.slice(6).replace(/\.mdx$/, "")),
        path + " points to " + url.pathname
      );
  }
  doc.defaultView.close();
}
for (const slug of articles) {
  const path = "/blog/" + slug;
  const { data } = matter(readFileSync("src/content/blog/" + slug + ".mdx", "utf8"));
  topics.add(data.category);
  assert(data.category && data.title && data.description, slug + " metadata missing");
  if (data.image?.startsWith("/"))
    assert(existsSync("public" + data.image), slug + " missing cover");
  assert(
    sitemap.includes(path + "<") && rss.includes(path) && llms.includes(path + ".mdx"),
    slug + " missing from index"
  );
  assert(index.querySelector('a[href="' + path + '"]'), slug + " missing from blog index");
  assert(read("blog.mdx/" + slug + ".body").includes(data.title), slug + " MDX");
}
const print = read("resume/tony-santana/print.html.body");
assert(!/<(img|svg|table|canvas|picture|aside)\b/i.test(print), "Résumé must be text only");
for (const source of [print, read("cv.mdx/tony-santana.body"), read("llms-full.txt.body")]) {
  for (const word of ["Tony Santana", "OfficePuzzle", "Falabella", "PressJet", "Hauler Network"])
    assert(source.includes(word), "Missing " + word);
}
assert(!home.querySelector('link[rel=preload][href*=".wasm"]'));
console.log(
  `Checked ${pages.length} pages, ${articles.length} articles and ${topics.size} topics. Home HTML gzip size ${gzipSync(read("index.html")).length} bytes.`
);
