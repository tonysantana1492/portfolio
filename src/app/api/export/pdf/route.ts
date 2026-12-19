import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PROFILE } from "@/content/profile";
import { createResumeEngine, FONT_FACES } from "@/lib/resume-engine";
import { buildResumeHtml } from "@/lib/resume-print-html";
import { getCvBySlug } from "@/services/resume";

export const maxDuration = 60;

// Cache only the compiled engine and fonts, never a rendered résumé.
async function loadAssets() {
  const root = join(process.cwd(), "public");
  const [module, ...fonts] = await Promise.all([
    readFile(join(root, "pressjet/pressjet.wasm")).then((bytes) =>
      WebAssembly.compile(new Uint8Array(bytes))
    ),
    ...FONT_FACES.map(({ file }) =>
      readFile(join(root, "fonts/pressjet", file + ".ttf"), "base64")
    ),
  ]);
  return { module, fonts };
}
let assets: ReturnType<typeof loadAssets> | undefined;

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!slug) return Response.json({ error: "Slug is required" }, { status: 400 });
  if (!getCvBySlug(slug)) return Response.json({ error: "Résumé not found" }, { status: 404 });
  try {
    assets ??= loadAssets().catch((error) => {
      assets = undefined;
      throw error;
    });
    const { module, fonts } = await assets;
    const render = createResumeEngine(module, fonts);
    const { pdf } = await render(buildResumeHtml(PROFILE));
    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Cache-Control": "private, no-store",
        "Content-Disposition": `attachment; filename="${PROFILE.resume.slug}.pdf"`,
      },
    });
  } catch (error) {
    console.error("PressJet résumé generation failed", error);
    return Response.json({ error: "Could not generate résumé" }, { status: 500 });
  }
}
