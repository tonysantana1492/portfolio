// Regenerate the static fallback from the exact HTML endpoint used by the web worker.
import { readFile, writeFile } from "node:fs/promises";
import { createRenderer } from "@pressjet/wasm";

const html = await readFile(
  process.argv[2] ?? ".next/server/app/resume/tony-santana/print.html.body",
  "utf8"
);
const renderer = createRenderer(
  await WebAssembly.compile(await readFile("public/pressjet/pressjet.wasm"))
);
const fonts = await Promise.all(
  ["Regular", "Bold"].map(async (name, i) => ({
    family: "IBM Plex Sans",
    weight: i ? 700 : 400,
    style: "normal",
    src: (await readFile(`public/fonts/pressjet/IBMPlexSans-${name}.ttf`)).toString("base64"),
  }))
);
const { pdf, inspection } = await renderer.renderHtml(html, {
  fonts,
  inspect: true,
  profile: "pdf-ua-1",
  lang: "en-US",
});
console.log(inspection.pages.length, "pages", inspection.diagnostics);
await writeFile("public/tony-santana.pdf", pdf);
