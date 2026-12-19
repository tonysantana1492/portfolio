/// <reference lib="webworker" />
import { createResumeEngine, FONT_FACES } from "@/lib/resume-engine";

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

type Engine = ReturnType<typeof createResumeEngine>;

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
    return createResumeEngine(module, sources);
  })();
  engine.catch(() => {
    engine = undefined;
  });
  return engine;
}

self.onmessage = async ({ data }: MessageEvent<ResumeRenderRequest>) => {
  try {
    const setupStart = performance.now();
    const render = await loadEngine();
    const setupMs = performance.now() - setupStart;

    const renderStart = performance.now();
    const { pdf, inspection } = await render(data.html);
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
