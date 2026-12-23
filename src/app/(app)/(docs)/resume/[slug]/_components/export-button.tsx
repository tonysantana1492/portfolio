"use client";

import { useState } from "react";

import type { ResumeRenderResponse } from "./pressjet-resume.worker";
import { DownloadCloudIcon, LoaderCircleIcon, type LucideIcon } from "lucide-react";
import { ButtonWithTooltip } from "@/components/shared/button-with-tooltip";
import { Button } from "@/components/ui/button";
import { NoticeArt, NoticeCredit, NoticeGlow, NoticeProgress } from "@/components/ui/notice";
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

const PRESSJET_LOGO = "/images/projects/pressjet.svg";

function showPrinting(description: string, id?: string | number) {
  return toast.loading("Printing your résumé", {
    id,
    icon: <NoticeArt src={PRESSJET_LOGO} status="busy" />,
    // Clears the actions of an earlier attempt when the same card is reused.
    action: undefined,
    cancel: undefined,
    closeButton: false,
    description: (
      <>
        {description}
        <NoticeProgress label="Résumé progress" />
        <NoticeCredit />
      </>
    ),
  });
}

function showReady(
  id: string | number,
  pdf: Blob,
  name: string,
  description: string,
  facts: string[]
) {
  toast.success("Your résumé is ready", {
    id,
    icon: <NoticeArt src={PRESSJET_LOGO} status="success" />,
    duration: 12000,
    closeButton: true,
    description: (
      <>
        {description}
        <span className="notice-facts">
          {facts.map((fact) => (
            <span key={fact}>{fact}</span>
          ))}
        </span>
        <NoticeCredit />
        <NoticeGlow />
      </>
    ),
    cancel: {
      label: "Save again",
      onClick: (event) => {
        event.preventDefault();
        savePdf(pdf, name);
      },
    },
    action: {
      label: "Open PDF",
      onClick: () => window.open(temporaryUrl(pdf), "_blank", "noopener,noreferrer"),
    },
  });
}

/** Each action gets its own address, so a card kept open never points at an expired one. */
function temporaryUrl(pdf: Blob) {
  const url = URL.createObjectURL(pdf);
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return url;
}

function savePdf(pdf: Blob, name: string) {
  download(temporaryUrl(pdf), `${name}.pdf`);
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

  const downloadAsPdf = async (retryId?: string | number) => {
    if (isLoading) return;
    setIsLoading(true);
    const toastId = showPrinting("PressJet is laying out the pages in your browser.", retryId);

    const downloadFromServer = async () => {
      showPrinting("PressJet is laying out the pages on the server.", toastId);
      const started = performance.now();
      const pdf = await fetchResumePdf(slug);
      const elapsed = performance.now() - started;
      savePdf(pdf, fileName);
      showReady(toastId, pdf, fileName, "Made on the server with PressJet.", [
        `${Math.round(pdf.size / 1024)} KB`,
        formatMs(elapsed),
      ]);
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
        const pdf = new Blob([result.pdf as BlobPart], { type: "application/pdf" });
        savePdf(pdf, fileName);

        const kilobytes = Math.round(result.pdf.byteLength / 1024);
        showReady(toastId, pdf, fileName, "Made in your browser with PressJet.", [
          `${result.pages} ${result.pages === 1 ? "page" : "pages"}`,
          `${kilobytes} KB`,
          formatMs(result.renderMs),
        ]);
        if (result.warnings.length > 0) console.warn("PressJet diagnostics", result.warnings);
      } catch (error) {
        console.error("PressJet export failed", error);
        worker?.terminate();
        worker = undefined;
        await downloadFromServer();
      }
    } catch (serverError) {
      console.error("Server résumé export failed", serverError);
      toast.error("The résumé didn’t generate", {
        id: toastId,
        icon: <NoticeArt src={PRESSJET_LOGO} status="error" />,
        duration: 12000,
        closeButton: true,
        description: "Check your connection and try again.",
        action: { label: "Try again", onClick: () => void downloadAsPdf(toastId) },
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
        onClick={() => void downloadAsPdf()}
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
      onClick={() => void downloadAsPdf()}
      disabled={isLoading}
      className={className}
      size={size}
      {...props}
    >
      {content}
    </Button>
  );
}
