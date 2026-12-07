"use client";

import { useEffect, useId, useRef, useState } from "react";

import mermaid from "mermaid";
import { useTheme } from "next-themes";
import { AreaChart, parseXyChart } from "@/components/shared/area-chart";
import { cn } from "@/lib/utils";

type Palette = {
  foreground: string;
  muted: string;
  border: string;
  surface: string;
  background: string;
  brand: string;
};

/**
 * Mermaid parses colors itself and only understands hex and rgb, while the theme tokens are
 * oklch and color-mix. Painting each token on a 1×1 canvas turns it into a hex color.
 */
function readPalette(element: HTMLElement): Palette {
  const styles = getComputedStyle(element);
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });

  const toHex = (token: string, fallback: string) => {
    const value = styles.getPropertyValue(token).trim();
    if (!context || !value) return fallback;
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = fallback;
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
    return `#${[r, g, b].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
  };

  return {
    foreground: toHex("--foreground", "#fafafa"),
    muted: toHex("--muted-foreground", "#a1a1aa"),
    border: toHex("--border", "#27272a"),
    surface: toHex("--surface", "#0c0c0f"),
    background: toHex("--background", "#09090b"),
    brand: toHex("--brand", "#38bdf8"),
  };
}

function configure(palette: Palette, fontFamily: string, dark: boolean, width: number) {
  const narrow = width < NARROW_WIDTH;
  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    securityLevel: "strict",
    suppressErrorRendering: true,
    logLevel: "error",
    fontFamily,
    flowchart: { htmlLabels: true, curve: "basis", nodeSpacing: 36, rankSpacing: 48, padding: 14 },
    sequence: narrow
      ? { width: 112, actorMargin: 20, messageMargin: 24, noteMargin: 8, mirrorActors: false }
      : { actorMargin: 48, messageMargin: 28, noteMargin: 12, mirrorActors: false },
    xyChart: {
      width: narrow ? Math.max(300, Math.round(width)) : 720,
      height: narrow ? 300 : 380,
      titleFontSize: narrow ? 15 : 18,
      showDataLabel: false,
    },
    themeVariables: {
      darkMode: dark,
      fontFamily,
      fontSize: "14px",
      background: palette.background,
      mainBkg: palette.surface,
      primaryColor: palette.surface,
      primaryTextColor: palette.foreground,
      primaryBorderColor: palette.border,
      secondaryColor: palette.surface,
      tertiaryColor: palette.surface,
      nodeBorder: palette.border,
      nodeTextColor: palette.foreground,
      lineColor: palette.muted,
      textColor: palette.foreground,
      titleColor: palette.foreground,
      clusterBkg: palette.surface,
      clusterBorder: palette.border,
      edgeLabelBackground: palette.background,
      actorBkg: palette.surface,
      actorBorder: palette.border,
      actorTextColor: palette.foreground,
      actorLineColor: palette.border,
      signalColor: palette.muted,
      signalTextColor: palette.foreground,
      labelBoxBkgColor: palette.surface,
      labelBoxBorderColor: palette.border,
      labelTextColor: palette.foreground,
      loopTextColor: palette.muted,
      noteBkgColor: palette.surface,
      noteBorderColor: palette.brand,
      noteTextColor: palette.foreground,
      activationBkgColor: palette.surface,
      activationBorderColor: palette.brand,
      sequenceNumberColor: palette.background,
      xyChart: {
        backgroundColor: "transparent",
        titleColor: palette.foreground,
        xAxisLabelColor: palette.muted,
        xAxisTitleColor: palette.muted,
        xAxisLineColor: palette.border,
        xAxisTickColor: palette.border,
        yAxisLabelColor: palette.muted,
        yAxisTitleColor: palette.muted,
        yAxisLineColor: palette.border,
        yAxisTickColor: palette.border,
        plotColorPalette: palette.brand,
      },
    },
    themeCSS: `
      .node rect, .node polygon, .cluster rect { rx: 10px; ry: 10px; stroke-width: 1px; }
      .node .label, .nodeLabel, .edgeLabel { font-weight: 500; line-height: 1.35; }
      .edgeLabel, .edgeLabel p, .labelBkg { background-color: ${palette.background} !important; border-radius: 6px; }
      .edgeLabel p { padding: 0 6px; }
      .flowchart-link, .messageLine0, .messageLine1 { stroke-width: 1.5px; }
      .marker, marker path { fill: ${palette.muted} !important; stroke: ${palette.muted} !important; }
      .actor { stroke-width: 1px; }
      .main .title, .titleText { font-weight: 600; }
    `,
  });
}

/** Below this width diagrams adapt so their text stays readable on a phone. */
const NARROW_WIDTH = 560;
const HORIZONTAL_FLOWCHART = /^(\s*(?:flowchart|graph)\s+)(LR|RL)\b/;
const SEQUENCE = /^\s*sequenceDiagram\b/;
/** The smallest scale a diagram is shown at on a phone before it scrolls instead of shrinking. */
const MIN_SCALE = 0.6;
/** A horizontal flowchart shown smaller than this is tried top to bottom as well. */
const FLIP_BELOW_SCALE = 0.75;

function viewBoxWidth(svg: string) {
  const values = svg
    .match(/viewBox="([^"]+)"/)?.[1]
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  const width = values?.[2];
  return width && Number.isFinite(width) && width > 0 ? width : null;
}

/**
 * A left-to-right flowchart that would shrink too much is also drawn top to bottom, and the
 * version that needs less shrinking wins: long chains read better vertical, fans of branches as
 * drawn. On a phone, one still too small keeps a readable size and scrolls inside its box.
 */
async function renderFitted(id: string, chart: string, width: number) {
  const { svg } = await mermaid.render(id, chart);
  const across = viewBoxWidth(svg);
  const shrinks = across !== null && width / across < FLIP_BELOW_SCALE;

  let best = svg;
  if (shrinks && HORIZONTAL_FLOWCHART.test(chart)) {
    const flipped = chart.replace(HORIZONTAL_FLOWCHART, "$1TB");
    const { svg: vertical } = await mermaid.render(`${id}v`, flipped);
    const down = viewBoxWidth(vertical);
    if (across && down && down < across) best = vertical;
  }
  if (width >= NARROW_WIDTH) return { svg: best, minWidth: undefined };

  // Still too small to read: keep it at a readable size and let it scroll inside its box.
  const natural = viewBoxWidth(best);
  const minWidth =
    natural && width / natural < MIN_SCALE ? Math.round(natural * MIN_SCALE) : undefined;
  return { svg: best, minWidth };
}

let renderQueue: Promise<unknown> = Promise.resolve();

/** Mermaid keeps one global configuration, so diagrams render one after another. */
function renderInQueue<T>(task: () => Promise<T>) {
  const next = renderQueue.then(task, task);
  renderQueue = next.catch(() => undefined);
  return next;
}

/**
 * A Mermaid diagram drawn with the site's colors and fonts: transparent over the dot grid, in the
 * page's accent (each post's cover color), redrawn when the theme changes.
 */
export default function Mermaid({ chart, className }: { chart: string; className?: string }) {
  // Bar and line charts are drawn as a dotted area chart; Mermaid draws everything else.
  const xyChart = parseXyChart(chart);
  return xyChart ? (
    <AreaChart chart={xyChart} className={className} />
  ) : (
    <MermaidDiagram chart={chart} className={className} />
  );
}

function MermaidDiagram({ chart, className }: { chart: string; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState("");
  const [minWidth, setMinWidth] = useState<number>();
  const [failed, setFailed] = useState(false);
  const [width, setWidth] = useState<number | null>(null);
  const narrow = width !== null && width < NARROW_WIDTH;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    // Re-render only when the layout crosses a meaningful step, not on every pixel.
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width / 40) * 40;
      setWidth((current) => (current === next ? current : next));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    // Wait for the theme and the width so each diagram is drawn once, with its final colors.
    if (!container || !chart || width === null || !resolvedTheme) return;
    let active = true;

    renderInQueue(async () => {
      await document.fonts.ready;
      if (!active) return;
      configure(
        readPalette(container),
        getComputedStyle(container).fontFamily,
        resolvedTheme !== "light",
        width
      );
      const rendered = await renderFitted(id, chart, width);
      if (active) {
        setSvg(rendered.svg);
        setMinWidth(rendered.minWidth);
        setFailed(false);
      }
    }).catch((error) => {
      console.error("Mermaid rendering error", error);
      if (active) setFailed(true);
    });

    return () => {
      active = false;
    };
  }, [chart, id, resolvedTheme, width]);

  return (
    <figure
      className={cn(
        "not-prose my-7 overflow-x-auto rounded-2xl border border-edge bg-dots p-4 font-sans [background-size:16px_16px] sm:p-6",
        className
      )}
    >
      <div
        ref={containerRef}
        role="img"
        aria-label="Diagram"
        className={cn(
          "mx-auto flex min-h-24 items-center justify-center [&_svg]:h-auto [&_svg]:max-w-full",
          // Sequence diagrams cannot turn vertical; on phones they keep a readable width and scroll.
          narrow &&
            SEQUENCE.test(chart) &&
            "justify-start [&_svg]:min-w-[600px] [&_svg]:max-w-none",
          minWidth && "justify-start [&_svg]:min-w-(--diagram-min-width) [&_svg]:max-w-none"
        )}
        style={
          minWidth ? ({ "--diagram-min-width": `${minWidth}px` } as React.CSSProperties) : undefined
        }
      >
        {svg ? (
          <div
            className="contents"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: Mermaid returns sanitized SVG (securityLevel strict).
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : failed ? (
          <pre className="w-full overflow-x-auto font-mono text-muted-foreground text-xs">
            {chart}
          </pre>
        ) : (
          <span className="font-mono text-muted-foreground text-xs">Drawing diagram…</span>
        )}
      </div>
    </figure>
  );
}
