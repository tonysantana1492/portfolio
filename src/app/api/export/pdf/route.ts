import { type NextRequest, NextResponse } from "next/server";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getCvBySlug } from "@/services/resume";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  if (!slug) return NextResponse.json({ error: "Slug is required" }, { status: 400 });
  if (!getCvBySlug(slug)) return NextResponse.json({ error: "Résumé not found" }, { status: 404 });
  const pdf = await readFile(join(process.cwd(), "public/tony-santana.pdf"));
  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="tony-santana.pdf"',
    },
  });
}
