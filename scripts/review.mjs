import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import sharp from "sharp";

const modules = process.argv[2] || "node_modules";
const puppeteer = createRequire(resolve(modules, "review.cjs"))("puppeteer-core");
const root = "http://localhost:3000";
const routes = ["/", "/resume/tony-santana", "/blog", "/blog/building-a-native-pdf-engine"];
const failures = [];
const candidate = process.env.REVIEW_VERSION === "candidate";
const evidence = [];
mkdirSync("review", { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  let activityRequests = 0;
  let homepageLoads = 0;
  page.on("request", (request) => {
    if (request.isNavigationRequest() && request.url() === `${root}/`) homepageLoads++;
    if (request.url() === root + "/api/activity") activityRequests++;
  });
  page.on("pageerror", (e) => {
    if (failures.length < 5) console.log("PAGE ERROR", (e.stack ?? e.message).slice(0, 900));
    failures.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error" && /hydration|minified react/i.test(m.text())) failures.push(m.text());
  });
  for (const [i, route] of routes.entries()) {
    await page.setViewport({ width: 1440, height: 1000 });
    console.log("REVIEW", route);
    const res = await page.goto(root + route, { waitUntil: "load", timeout: 60000 });
    // Wait for the actual app and its theme provider. Background fetches can continue.
    console.log("NAVIGATION", res.status(), res.headers()["content-type"], page.url());
    try {
      await page.waitForFunction(
        () =>
          document.body?.classList.contains("theme-default") && document.querySelector("main h1"),
        { timeout: 45000 }
      );
    } catch (error) {
      console.log(
        "PAGE STATE",
        await page.evaluate(() => ({
          title: document.title,
          readyState: document.readyState,
          bodyClass: document.body?.className,
          heading: document.querySelector("main h1")?.textContent,
          text: document.body?.innerText?.slice(0, 500),
        }))
      );
      await page.screenshot({ path: `review/navigation-failure-${i}.jpg` });
      throw error;
    }
    if (!res.ok() && res.status() !== 304) failures.push(`${route} ${res.status()}`);
    if (candidate && i === 0 && activityRequests !== 0)
      failures.push("Optional activity requested before viewing the section");
    if (candidate && i === 0) {
      await page.waitForFunction(() => !!navigator.serviceWorker.controller);
      await page.click("#projects button");
      await page.waitForSelector("[data-sonner-toast] [data-cancel]");
      // The card slides in from outside the viewport; a locator waits until it settles.
      await page.locator("[data-sonner-toast] [data-action]").click();
      await page.waitForSelector("[data-sonner-toast] progress");
      await page.waitForFunction(() =>
        document.querySelector("[data-sonner-toast]")?.textContent.includes("The preview is live")
      );
      await page.hover("[data-sonner-toast]");
      await page.locator('[data-sonner-toast] [aria-label="Dismiss notification"]').click();
      await page.waitForSelector("[data-sonner-toast]", { hidden: true });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      if (homepageLoads !== 1)
        failures.push(`First visit loaded the homepage ${homepageLoads} times`);
      const avatar = await page.$eval('img[alt*="avatar"]', (img) => ({
        src: img.currentSrc,
        srcSet: img.srcset,
        width: img.naturalWidth,
      }));
      if (
        !avatar.src.includes("/images/generated/avatar-") ||
        !avatar.srcSet.includes("320w") ||
        avatar.width === 0
      )
        failures.push("Responsive portrait source");
      console.log("PORTRAIT", JSON.stringify(avatar));
    }
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.addScriptTag({ path: resolve(modules, "axe-core/axe.min.js") });
    for (const theme of ["dark", "light"]) {
      await page.evaluate((t) => {
        if (!document.documentElement.classList.contains(t)) {
          Array.from(document.querySelectorAll("header button"))
            .find((button) => button.textContent.includes("Toggle Theme"))
            .click();
        }
      }, theme);
      await page.waitForFunction((t) => document.documentElement.classList.contains(t), {}, theme);
      for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
        await page.setViewport({ width, height: width < 768 ? 844 : 1000 });
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        });
        if (candidate && i === 0 && width === 1440)
          await page.waitForSelector('button[aria-label="Open contact QR code"] canvas', {
            visible: true,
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
        if (candidate && issues.length)
          failures.push([route, theme, width, issues.map((v) => v[0])]);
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
    if (candidate && i === 2) {
      await page.click("fieldset button:nth-of-type(2)");
      await page.waitForFunction(
        () => document.querySelector("fieldset [aria-live]")?.textContent === "7 posts"
      );
      await page.type("input[placeholder='Search articles and tags']", "WebAssembly", {
        delay: 100,
      });
      await page.waitForFunction(
        () => document.querySelector("fieldset [aria-live]")?.textContent === "1 post"
      );
    }
    if (i === 0) {
      const assets = await page.evaluate(() =>
        performance.getEntriesByType("resource").map((entry) => entry.name)
      );
      if (
        assets.some(
          (url) => url.includes("/pressjet/pressjet.wasm") || url.includes("/fonts/pressjet/")
        )
      )
        failures.push("PDF assets loaded before request");
      const links = await page.$$eval("a[href]", (els) => [
        ...new Set(els.filter((a) => a.origin === location.origin).map((a) => a.pathname)),
      ]);
      for (const path of links) {
        const response = await fetch(root + path);
        if (response.status >= 400) failures.push(path);
        await response.body?.cancel();
      }
      if (candidate) {
        await page.keyboard.press("/");
        await page.waitForSelector("[cmdk-input]", { visible: true });
        await page.keyboard.press("Escape");
        await page.waitForSelector("[cmdk-input]", { hidden: true });
        const session = await page.createCDPSession();
        await session.send("Browser.setDownloadBehavior", {
          behavior: "allow",
          downloadPath: resolve("review"),
        });
        let fallback = false;
        page.on("request", (request) => {
          if (request.url().includes("/api/export/pdf")) fallback = true;
        });
        const clickDownload = () =>
          page.evaluate(() =>
            Array.from(document.querySelectorAll("button"))
              .find((button) => button.textContent.includes("Download Resume"))
              .click()
          );
        await clickDownload();
        const path = "review/Tony Santana.pdf";
        for (let tick = 0; tick < 100 && !existsSync(path); tick++)
          await new Promise((done) => setTimeout(done, 200));
        if (fallback || !existsSync(path)) failures.push("PressJet browser export");
        else {
          const output = execFileSync("pdftotext", ["-raw", path, "-"], { encoding: "utf8" });
          if (
            !output.includes("PressJet") ||
            !output.includes("Sonner SSR") ||
            /Hauler Network|FCE English/.test(output)
          )
            failures.push("browser résumé content");
          console.log("PRESSJET browser PDF", output.split("\f").length - 1, "pages");
        }
        const smallDir = resolve("review/data-saver");
        mkdirSync(smallDir, { recursive: true });
        await session.send("Browser.setDownloadBehavior", {
          behavior: "allow",
          downloadPath: smallDir,
        });
        await page.evaluate(() =>
          Object.defineProperty(navigator, "connection", {
            configurable: true,
            value: { saveData: true },
          })
        );
        let templateRequested = false;
        page.on("request", (request) => {
          if (request.url().endsWith("/print.html")) templateRequested = true;
        });
        fallback = false;
        await clickDownload();
        const smallPdf = resolve(smallDir, "Tony Santana.pdf");
        for (let tick = 0; tick < 100 && !existsSync(smallPdf); tick++)
          await new Promise((done) => setTimeout(done, 200));
        if (!fallback || templateRequested || !existsSync(smallPdf))
          failures.push("data saver export");
        else if (existsSync(path)) {
          const readText = (file) =>
            execFileSync("pdftotext", ["-raw", file, "-"], { encoding: "utf8" });
          if (readText(path) !== readText(smallPdf)) failures.push("PDF text mismatch");
          else
            console.log("PRESSJET data saver text matched", readFileSync(smallPdf).length, "bytes");
        }
        // Live, nonessential activity should load on scroll, not compete with the hero.
        await page.$eval("#open-source", (section) => section.scrollIntoView());
        await page.waitForFunction(
          () =>
            performance
              .getEntriesByType("resource")
              .some((entry) => entry.name.endsWith("/api/activity")),
          { timeout: 15000 }
        );
        console.log("DEFERRED activity requested after scrolling", activityRequests);
        await page.evaluate(() => window.scrollTo(0, 0));
      }
    }
  }
  if (candidate) {
    // Exercise an actual published Mermaid flowchart after the dependency upgrade.
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(root + "/blog/switching-ai-providers", { waitUntil: "load", timeout: 60000 });
    await page.waitForSelector('figure [aria-label="Diagram"] svg', { timeout: 30000 });
    await page.screenshot({ path: "review/mermaid-mobile.jpg", quality: 84, fullPage: true });
    await page.setViewport({ width: 1440, height: 1000 });
    await page.waitForSelector('figure [aria-label="Diagram"] svg', { timeout: 30000 });
    console.log("MERMAID published diagram rendered on mobile and desktop");
  }
} finally {
  await browser.close();
}
writeFileSync("review/axe.json", JSON.stringify(evidence, null, 2));
if (candidate) {
  const activity = await fetch(root + "/api/activity", { signal: AbortSignal.timeout(15000) });
  const data = await activity.json();
  if (
    !activity.ok ||
    !activity.headers.get("cache-control")?.includes("s-maxage") ||
    !Array.isArray(data.contributions) ||
    !Array.isArray(data.packages?.["sonner-ssr"])
  )
    failures.push("Public activity response");
  const rootRequire = createRequire(resolve("package.json"));
  const katex = createRequire(rootRequire.resolve("rehype-katex"))("katex");
  const math = katex.renderToString("x^2 + y^2", { throwOnError: true });
  if (!math.includes('class="katex"') || !math.includes("<math"))
    failures.push("KaTeX smoke check");
  else console.log("KATEX math output preserved");
  for (const [url, expectedStatus] of [
    ["/api/export/pdf", 400],
    ["/api/export/pdf?slug=unknown", 404],
    ["/api/export/word", 404],
  ]) {
    const response = await fetch(root + url);
    if (response.status !== expectedStatus) failures.push(`${url}: ${response.status}`);
    await response.body?.cancel();
  }
  for (const [url, type, expected] of [
    ["/sitemap.xml", "xml", "/resume/tony-santana"],
    ["/blog/rss", "xml", "building-a-native-pdf-engine"],
    ["/llms.txt", "markdown", "/resume/tony-santana.mdx"],
    ["/resume/tony-santana.mdx", "markdown", "AI & agent systems"],
    ["/about.md", "markdown", "AI & agent systems"],
    ["/projects.md", "markdown", "Sonner SSR"],
    ["/resume/tony-santana.mdx", "markdown", "Sonner SSR"],
  ]) {
    const response = await fetch(root + url);
    if (
      !response.ok ||
      !response.headers.get("content-type")?.includes(type) ||
      !(await response.text()).includes(expected)
    )
      failures.push(`Machine-readable endpoint: ${url}`);
  }
}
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
  if (candidate) {
    const info = execFileSync("pdfinfo", ["review/resume.pdf"], { encoding: "utf8" });
    const fonts = execFileSync("pdffonts", ["review/resume.pdf"], { encoding: "utf8" });
    if (!/Tagged:\s+yes/.test(info) || !/Pages:\s+2\b/.test(info))
      failures.push("Tagged two-page résumé");
    const fontRows = fonts.trim().split("\n").slice(2);
    if (!fontRows.length || fontRows.some((row) => !/yes\s+yes\s+yes\s+\d+\s+\d+\s*$/.test(row)))
      failures.push("PDF embedded fonts and Unicode mapping");
    if (
      !/no-store/.test(pdf.headers.get("cache-control") ?? "") ||
      !pdf.headers.get("content-type")?.includes("application/pdf")
    )
      failures.push("PDF response headers");
    if (/Hauler Network|FCE English|^Languages$/m.test(text))
      failures.push("Unwanted résumé sections");
    console.log(
      "PRESSJET PDF",
      JSON.stringify({ tagged: /Tagged:\s+yes/.test(info), pages: 2, fonts: fontRows.length })
    );
  }
} else failures.push(`PDF ${pdf.status}`);
console.log("CHECKS", JSON.stringify(failures).slice(0, 900));
for (const [mode, run] of [
  ["mobile", 1],
  ["desktop", 1],
  ["mobile", 2],
  ["mobile", 3],
]) {
  const path = `review/${mode}${run === 1 ? "" : `-${run}`}.json`;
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
    "lcp-breakdown-insight",
    "lcp-discovery-insight",
    "render-blocking-insight",
  ])
    console.log("DETAIL", key, JSON.stringify(audits[key]?.details?.items)?.slice(0, 1600));
  console.log(
    "RESOURCES",
    mode,
    JSON.stringify(
      audits["resource-summary"].details.items.map(
        ({ resourceType, requestCount, transferSize }) => [resourceType, requestCount, transferSize]
      )
    )
  );
  console.log("LIGHTHOUSE", mode, JSON.stringify(metrics));
  console.log(
    "FAILED AUDITS",
    Object.keys(audits)
      .filter((k) => audits[k].score === 0)
      .join(",")
  );
}
if (failures.length) process.exitCode = 1;
