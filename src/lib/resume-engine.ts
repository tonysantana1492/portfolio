import { createRenderer, type HtmlOptions } from "@pressjet/wasm";

export const FONT_FACES = [
  { family: "IBM Plex Sans", weight: 400, file: "IBMPlexSans-Regular" },
  { family: "IBM Plex Sans", weight: 500, file: "IBMPlexSans-Medium" },
  { family: "IBM Plex Sans", weight: 600, file: "IBMPlexSans-SemiBold" },
  { family: "IBM Plex Sans", weight: 700, file: "IBMPlexSans-Bold" },
  { family: "IBM Plex Mono", weight: 400, file: "IBMPlexMono-Regular" },
  { family: "IBM Plex Mono", weight: 500, file: "IBMPlexMono-Medium" },
] as const;

export function createResumeEngine(module: WebAssembly.Module, sources: string[]) {
  const fonts: NonNullable<HtmlOptions["fonts"]> = FONT_FACES.map((face, index) => ({
    family: face.family,
    weight: face.weight,
    style: "normal",
    src: sources[index],
  }));
  const renderer = createRenderer(module);
  return (html: string) =>
    renderer.renderHtml(html, {
      fonts,
      inspect: true,
      profile: "pdf-ua-1",
      lang: "en-US",
    });
}
