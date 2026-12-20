"use client";

import { useState } from "react";

import type { ResumeRenderResponse } from "./pressjet-resume.worker";
import { DownloadCloudIcon, ExternalLink, LoaderCircleIcon, type LucideIcon } from "lucide-react";
import { ButtonWithTooltip } from "@/components/shared/button-with-tooltip";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/notifications";

interface IDownloadProps {
  slug: string;
  fileName: string;
  icon?: LucideIcon;
  text?: string;
  tooltipText?: string;
}

let worker: Worker | undefined;

function getWorker() {
  worker ??= new Worker(new URL("./pressjet-resume.worker.ts", import.meta.url), {
    type: "module",
  });
  return worker;
}

function renderWithPressJet(html: string) {
  return new Promise<Extract<ResumeRenderResponse, { ok: true }>>((resolve, reject) => {
    const target = getWorker();
    const onMessage = ({ data }: MessageEvent<ResumeRenderResponse>) => {
      target.removeEventListener("message", onMessage);
      target.removeEventListener("error", onError);
      if (data.ok) resolve(data);
      else reject(new Error(data.error));
    };
    const onError = (event: ErrorEvent) => {
      target.removeEventListener("message", onMessage);
      target.removeEventListener("error", onError);
      worker = undefined;
      reject(new Error(event.message || "The PDF worker stopped."));
    };
    target.addEventListener("message", onMessage);
    target.addEventListener("error", onError);
    target.postMessage({ html });
  });
}

function download(href: string, fileName: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function formatMs(ms: number) {
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)} s` : `${Math.round(ms)} ms`;
}

// Keep the client-side renderer by default. On constrained connections a finished
// PDF is much smaller than fetching the engine, the print template and fonts.
function preferSmallDownload() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  return (
    connection?.saveData ||
    connection?.effectiveType === "slow-2g" ||
    connection?.effectiveType === "2g"
  );
}

async function fetchResumePdf(slug: string) {
  const response = await fetch(`/api/export/pdf?slug=${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });
  if (!response.ok || !response.headers.get("content-type")?.startsWith("application/pdf")) {
    throw new Error(`PDF generation failed (${response.status}).`);
  }
  return response.blob();
}

function openPdfAction(url: string) {
  return {
    label: (
      <span className="inline-flex items-center gap-1.5 align-middle">
        Open <ExternalLink aria-hidden="true" size={15} />
      </span>
    ),
    onClick: () => window.open(url, "_blank", "noopener,noreferrer"),
  };
}

function savePdf(pdf: Blob, name: string) {
  const url = URL.createObjectURL(pdf);
  download(url, `${name}.pdf`);
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return url;
}

export function ExportButton({
  slug,
  fileName,
  className,
  tooltipText,
  icon: Icon = DownloadCloudIcon,
  text,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof Button> & IDownloadProps) {
  const [isLoading, setIsLoading] = useState(false);

  const downloadAsPdf = async () => {
    if (isLoading) return;
    setIsLoading(true);
    const toastId = toast.loading("Printing with PressJet…");

    const downloadFromServer = async () => {
      toast.loading("Generating with PressJet on the server…", { id: toastId });
      const started = performance.now();
      const pdf = await fetchResumePdf(slug);
      const elapsed = performance.now() - started;
      const url = savePdf(pdf, fileName);
      toast.success("Résumé PDF ready", {
        id: toastId,
        description: (
          <>
            <strong>{Math.round(pdf.size / 1024)} KB</strong> · Received from PressJet in{" "}
            <strong>{formatMs(elapsed)}</strong>
          </>
        ),
        action: openPdfAction(url),
      });
    };

    try {
      if (preferSmallDownload()) {
        await downloadFromServer();
        return;
      }
      try {
        const response = await fetch(`/resume/${encodeURIComponent(slug)}/print.html`, {
          cache: "no-store",
        });
        if (!response.ok) throw new Error(`The résumé could not be loaded (${response.status}).`);

        const result = await renderWithPressJet(await response.text());
        const url = savePdf(
          new Blob([result.pdf as BlobPart], { type: "application/pdf" }),
          fileName
        );

        const kilobytes = Math.round(result.pdf.byteLength / 1024);
        toast.success("Résumé PDF ready", {
          id: toastId,
          description: (
            <>
              {result.pages} {result.pages === 1 ? "page" : "pages"} ·{" "}
              <strong>{kilobytes} KB</strong>
              <br />
              PressJet rendered it in <strong>{formatMs(result.renderMs)}</strong>
            </>
          ),
          action: openPdfAction(url),
        });
        if (result.warnings.length > 0) console.warn("PressJet diagnostics", result.warnings);
      } catch (error) {
        console.error("PressJet export failed", error);
        worker?.terminate();
        worker = undefined;
        await downloadFromServer();
      }
    } catch (serverError) {
      console.error("Server résumé export failed", serverError);
      toast.error("Could not generate the résumé. Please try again.", { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  const content = (
    <>
      {isLoading ? <LoaderCircleIcon className="animate-spin" /> : <Icon />}
      {text}
    </>
  );

  if (tooltipText) {
    return (
      <ButtonWithTooltip
        variant={variant ?? "secondary"}
        size={size ?? "icon:sm"}
        onClick={downloadAsPdf}
        disabled={isLoading}
        className={className}
        tooltipText={tooltipText}
        {...props}
        aria-label="Export as PDF"
      >
        {content}
      </ButtonWithTooltip>
    );
  }

  return (
    <Button
      variant={variant ?? "secondary"}
      onClick={downloadAsPdf}
      disabled={isLoading}
      className={className}
      size={size}
      {...props}
    >
      {content}
    </Button>
  );
}
