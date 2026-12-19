/// <reference lib="webworker" />
import { createRenderer, type HtmlOptions, type Renderer } from "@pressjet/wasm";

export type ResumeRenderRequest = { html: string };

export type ResumeRenderResponse =
  | {
      ok: true;
      pdf: Uint8Array;
      pages: number;
      /** Fetching and compiling the engine and fonts; zero once they are cached in this worker. */
      setupMs: number;
      renderMs: number;
      warnings: string[];
    }
  | { ok: false; error: string };

const FONT_FACES = [
  { family: "IBM Plex Sans", weight: 400, file: "IBMPlexSans-Regular" },
  { family: "IBM Plex Sans", weight: 500, file: "IBMPlexSans-Medium" },
  { family: "IBM Plex Sans", weight: 600, file: "IBMPlexSans-SemiBold" },
  { family: "IBM Plex Sans", weight: 700, file: "IBMPlexSans-Bold" },
  { family: "IBM Plex Mono", weight: 400, file: "IBMPlexMono-Regular" },
  { family: "IBM Plex Mono", weight: 500, file: "IBMPlexMono-Medium" },
] as const;

type Engine = { renderer: Renderer; fonts: NonNullable<HtmlOptions["fonts"]> };

let engine: Promise<Engine> | undefined;

async function compileEngine() {
  const response = await fetch("/pressjet/pressjet.wasm");
  if (!response.ok) throw new Error(`The PDF engine could not be loaded (${response.status}).`);
  try {
    return await WebAssembly.compileStreaming(response.clone());
  } catch {
    // Servers that do not send application/wasm cannot stream; compile from the bytes instead.
    return WebAssembly.compile(await response.arrayBuffer());
  }
}

async function loadFont(file: string) {
  const response = await fetch(`/fonts/pressjet/${file}.ttf`);
  if (!response.ok) throw new Error(`The font ${file} could not be loaded (${response.status}).`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function loadEngine() {
  engine ??= (async () => {
    const [module, ...sources] = await Promise.all([
      compileEngine(),
      ...FONT_FACES.map((face) => loadFont(face.file)),
    ]);
    const fonts = FONT_FACES.map((face, index) => ({
      family: face.family,
      weight: face.weight,
      style: "normal" as const,
      src: sources[index],
    }));
    return { renderer: createRenderer(module), fonts };
  })();
  engine.catch(() => {
    engine = undefined;
  });
  return engine;
}

self.onmessage = async ({ data }: MessageEvent<ResumeRenderRequest>) => {
  try {
    const setupStart = performance.now();
    const { renderer, fonts } = await loadEngine();
    const setupMs = performance.now() - setupStart;

    const renderStart = performance.now();
    // PDF/UA-1 tags the semantic HTML (headings, lists, table, sections) and records the language,
    // so screen readers and résumé parsers read the structure, not just the text.
    const { pdf, inspection } = await renderer.renderHtml(data.html, {
      fonts,
      inspect: true,
      profile: "pdf-ua-1",
      lang: "en-US",
    });
    const renderMs = performance.now() - renderStart;

    const response: ResumeRenderResponse = {
      ok: true,
      pdf,
      pages: inspection?.pages.length ?? 0,
      setupMs,
      renderMs,
      warnings: (inspection?.diagnostics ?? []).map((d) => `${d.code}: ${d.message}`),
    };
    self.postMessage(response, { transfer: [pdf.buffer] });
  } catch (error) {
    const response: ResumeRenderResponse = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
    self.postMessage(response);
  }
};
