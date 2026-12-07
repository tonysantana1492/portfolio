"use client";

import { useState } from "react";

import type { ResumeRenderResponse } from "./pressjet-resume.worker";
import { DownloadCloudIcon, LoaderCircleIcon, type LucideIcon } from "lucide-react";
import { ButtonWithTooltip } from "@/components/shared/button-with-tooltip";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";

interface IDownloadProps {
  slug: string;
  fileName: string;
  icon?: LucideIcon;
  text?: string;
  tooltipText?: string;
}

/** The PDF printed earlier, used when PressJet cannot run in this browser. */
const FALLBACK_PDF = "/tony-santana.pdf";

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

/** Prints the résumé to PDF in the browser with PressJet's WebAssembly engine. */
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

    try {
      const response = await fetch(`/resume/${encodeURIComponent(slug)}/print.html`);
      if (!response.ok) throw new Error(`The résumé could not be loaded (${response.status}).`);

      const result = await renderWithPressJet(await response.text());
      const url = URL.createObjectURL(
        new Blob([result.pdf as BlobPart], { type: "application/pdf" })
      );
      download(url, `${fileName}.pdf`);
      setTimeout(() => URL.revokeObjectURL(url), 60_000);

      const kilobytes = Math.round(result.pdf.byteLength / 1024);
      const setup =
        result.setupMs >= 1 ? ` Engine and fonts loaded in ${formatMs(result.setupMs)}.` : "";
      toast.success(`Rendered by PressJet in ${formatMs(result.renderMs)}`, {
        id: toastId,
        description: `${result.pages} pages · ${kilobytes} KB, in your browser with WebAssembly.${setup}`,
        action: { label: "Open", onClick: () => window.open(url, "_blank", "noopener,noreferrer") },
      });
      if (result.warnings.length > 0) console.warn("PressJet diagnostics", result.warnings);
    } catch (error) {
      console.error("PressJet export failed", error);
      download(FALLBACK_PDF, `${fileName}.pdf`);
      toast.error("PressJet could not print here", {
        id: toastId,
        description: "Downloaded the saved PDF instead.",
      });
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
