import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const modules = process.argv[2] || "node_modules";
const root = "http://localhost:3000";
const routes = ["/", "/resume/tony-santana", "/blog", "/blog/building-a-native-pdf-engine"];
const failures = [];
const evidence = [];
mkdirSync("review", { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => failures.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && /hydration|minified react/i.test(m.text())) failures.push(m.text());
  });
  for (const [i, route] of routes.entries()) {
    await page.setViewport({ width: 1440, height: 1000 });
    const res = await page.goto(root + route, { waitUntil: "networkidle2" });
    if (!res.ok() && res.status() !== 304) failures.push(`${route} ${res.status()}`);
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.addScriptTag({ path: resolve(modules, "axe-core/axe.min.js") });
    for (const theme of ["dark", "light"]) {
      await page.evaluate((t) => {
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(t);
      }, theme);
      for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
        await page.setViewport({ width, height: width < 768 ? 844 : 1000 });
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        });
        const excess = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (excess > 1) failures.push([route, width, theme, excess]);
        if (width !== 390 && width !== 1440) continue;
        await page.screenshot({
          path: `review/${i}-${theme}-${width}.jpg`,
          quality: 84,
          fullPage: true,
        });
        if (
          (i === 0 && theme === "light") ||
          (i === 3 && theme === "dark") ||
          (i === 2 && theme === "light" && width === 390)
        ) {
          const shot = await sharp(`review/${i}-${theme}-${width}.jpg`)
            .extract({
              left: 0,
              top: i === 3 ? 660 : 0,
              width,
              height: width === 390 ? 1250 : 1150,
            })
            .resize(width === 390 ? 310 : 780)
            .jpeg({ quality: 60 })
            .toBuffer();
          for (const chunk of shot.toString("base64").match(/.{1,640}/g))
            console.log(`PREVIEW${i}${width}`, chunk);
        }
        const issues = await page.evaluate(async () =>
          (
            await window.axe.run({
              runOnly: {
                type: "tag",
                values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
              },
            })
          ).violations.map((v) => [
            v.id,
            v.impact,
            v.nodes.length,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
            v.nodes.map((n) => [n.html.slice(0, 100), n.failureSummary?.slice(0, 180)]),
          ])
        );
        evidence.push({ route, theme, width, issues });
        console.log(
          "AXE",
          i,
          theme,
          width,
          JSON.stringify(issues.map((v) => [v[0], v[2], v[5]])).slice(0, 1700)
        );
      }
    }
    await page.keyboard.press("Tab");
    if (!(await page.evaluate(() => document.activeElement !== document.body)))
      failures.push(`focus ${route}`);
    if (i === 0) {
      const links = await page.$$eval("a[href]", (els) => [
        ...new Set(els.filter((a) => a.origin === location.origin).map((a) => a.pathname)),
      ]);
      for (const path of links) {
        const response = await fetch(root + path);
        if (response.status >= 400) failures.push(path);
        await response.body?.cancel();
      }
    }
  }
} finally {
  await browser.close();
}
writeFileSync("review/axe.json", JSON.stringify(evidence, null, 2));
const pdf = await fetch(`${root}/api/export/pdf?slug=tony-santana`);
if (pdf.ok) {
  writeFileSync("review/resume.pdf", new Uint8Array(await pdf.arrayBuffer()));
  const text = execFileSync("pdftotext", ["-raw", "review/resume.pdf", "-"], { encoding: "utf8" });
  if (
    !/Summary[\s\S]+Experience[\s\S]+Selected Projects[\s\S]+PressJet[\s\S]+Skills[\s\S]+Education/.test(
      text
    )
  )
    failures.push("PDF reading order");
} else failures.push(`PDF ${pdf.status}`);
console.log("CHECKS", JSON.stringify(failures).slice(0, 900));
for (const mode of ["mobile", "desktop"]) {
  const path = `review/${mode}.json`;
  execFileSync(
    process.execPath,
    [
      resolve(modules, "lighthouse/cli/index.js"),
      `${root}/`,
      "--quiet",
      "--chrome-flags=--headless --no-sandbox",
      "--only-categories=performance,accessibility,best-practices,seo",
      "--output=json",
      `--output-path=${path}`,
      ...(mode === "desktop" ? ["--preset=desktop"] : []),
    ],
    { stdio: "inherit" }
  );
  const { categories, audits } = JSON.parse(readFileSync(path, "utf8"));
  const metrics = Object.fromEntries(
    Object.entries(categories).map(([k, v]) => [k, Math.round(v.score * 100)])
  );
  for (const k of [
    "largest-contentful-paint",
    "cumulative-layout-shift",
    "total-blocking-time",
    "total-byte-weight",
  ])
    metrics[k] = audits[k].numericValue;
  for (const key of [
    "errors-in-console",
    "largest-contentful-paint-element",
    "label-content-name-mismatch",
    "bootup-time",
  ])
    console.log("DETAIL", key, JSON.stringify(audits[key]?.details?.items)?.slice(0, 500));
  console.log("LIGHTHOUSE", mode, JSON.stringify(metrics));
  console.log(
    "FAILED AUDITS",
    Object.keys(audits)
      .filter((k) => audits[k].score === 0)
      .join(",")
  );
}
if (failures.length) process.exitCode = 1;
