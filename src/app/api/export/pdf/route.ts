import chromium from "@sparticuz/chromium";
import { type NextRequest, NextResponse } from "next/server";
import puppeteer, { type Browser } from "puppeteer-core";
import { SITE_INFO } from "@/config/site.config";
import { getCvBySlug } from "@/services/resume";

export const maxDuration = 60;

async function launchBrowser(): Promise<Browser> {
  if (process.env.VERCEL_ENV) {
    return puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: "shell",
    });
  }

  const local = await import("puppeteer");
  return local.default.launch({ headless: true });
}

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Slug is required" }, { status: 400 });
  }
  if (!getCvBySlug(slug)) {
    return NextResponse.json({ error: "Résumé not found" }, { status: 404 });
  }

  let browser: Browser | undefined;
  try {
    const origin =
      process.env.APP_URL ??
      (process.env.VERCEL_ENV ? SITE_INFO.url : `http://localhost:${process.env.PORT ?? 3000}`);
    const url = new URL(`/print/${encodeURIComponent(slug)}`, origin);
    browser = await launchBrowser();
    const page = await browser.newPage();
    const printResponse = await page.goto(url.href, {
      waitUntil: "networkidle2",
      timeout: 20_000,
    });
    if (!printResponse?.ok() || page.url() !== url.href) {
      return NextResponse.json({ error: "The print page could not be loaded" }, { status: 502 });
    }

    const pdf = await page.pdf({ printBackground: true });
    return new NextResponse(Buffer.from(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="page-output.pdf"',
      },
    });
  } catch (error) {
    console.error(error);
    return new NextResponse("An error occurred while generating the PDF.", {
      status: 500,
    });
  } finally {
    await browser?.close();
  }
}
