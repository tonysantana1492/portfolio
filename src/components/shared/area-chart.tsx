"use client";

import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type XyChart = {
  title?: string;
  labels: string[];
  values: number[];
  yTitle?: string;
  yMin: number;
  yMax: number;
};

const QUOTED = /"([^"]*)"/g;

/**
 * Reads the subset of Mermaid's `xychart-beta` that the posts use: a title, x-axis labels, an
 * optional y-axis title and range, and one `bar` or `line` series. Anything else returns null
 * and the chart is left to Mermaid.
 */
export function parseXyChart(source: string): XyChart | null {
  const lines = source
    .trim()
    .split("\n")
    .map((line) => line.trim());
  if (!lines[0]?.startsWith("xychart-beta")) return null;

  let title: string | undefined;
  let labels: string[] = [];
  let values: number[] = [];
  let yTitle: string | undefined;
  let yRange: [number, number] | undefined;
  let series = 0;

  for (const line of lines.slice(1)) {
    if (line.startsWith("title")) {
      title = line.match(/"([^"]*)"/)?.[1] ?? line.slice(5).trim();
    } else if (line.startsWith("x-axis")) {
      const list = line.match(/\[(.*)\]/)?.[1];
      if (!list) return null;
      labels = [...list.matchAll(QUOTED)].map((match) => match[1]);
      if (labels.length === 0) labels = list.split(",").map((label) => label.trim());
    } else if (line.startsWith("y-axis")) {
      yTitle = line.match(/"([^"]*)"/)?.[1];
      const range = line.match(/(-?[\d.]+)\s*-->\s*(-?[\d.]+)/);
      if (range) yRange = [Number(range[1]), Number(range[2])];
    } else if (line.startsWith("bar") || line.startsWith("line")) {
      series += 1;
      const list = line.match(/\[(.*)\]/)?.[1];
      if (!list) return null;
      values = list.split(",").map((value) => Number(value.trim()));
    } else if (line.length > 0) {
      return null;
    }
  }

  if (series !== 1 || values.length === 0 || values.some(Number.isNaN)) return null;
  if (labels.length !== values.length) return null;

  const [yMin, yMax] = yRange ?? [0, Math.max(...values)];
  return { title, labels, values, yTitle, yMin, yMax: yMax > yMin ? yMax : yMin + 1 };
}

/** Round, evenly spaced values for the y-axis grid, about four steps. */
function gridSteps(min: number, max: number) {
  const raw = (max - min) / 4;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((factor) => factor * magnitude).find((s) => s >= raw) ?? raw;
  const steps: number[] = [];
  for (let value = Math.ceil(min / step) * step; value <= max + 1e-9; value += step)
    steps.push(value);
  return steps;
}

/**
 * The posts' bar charts drawn as dots joined by a line, with the accent fading to transparent
 * underneath. It sizes its coordinate space to its box so labels keep their size on a phone.
 */
export function AreaChart({ chart, className }: { chart: XyChart; className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const gradientId = `area-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [width, setWidth] = useState(720);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(300, Math.min(720, Math.round(entry.contentRect.width))));
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const narrow = width < 480;
  const height = narrow ? 260 : 320;
  const pad = {
    top: chart.title ? 48 : 20,
    right: 16,
    bottom: 36,
    left: chart.yTitle && !narrow ? 56 : 40,
  };
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  const { values, labels, yMin, yMax } = chart;

  const x = (index: number) =>
    pad.left + (values.length === 1 ? plotWidth / 2 : (index / (values.length - 1)) * plotWidth);
  const y = (value: number) =>
    pad.top +
    plotHeight -
    ((Math.min(Math.max(value, yMin), yMax) - yMin) / (yMax - yMin)) * plotHeight;

  const points = values.map((value, index) => [x(index), y(value)] as const);
  const line = points.map(([px, py], index) => `${index ? "L" : "M"}${px},${py}`).join(" ");
  const baseline = pad.top + plotHeight;
  const area = `${line} L${points[points.length - 1][0]},${baseline} L${points[0][0]},${baseline} Z`;
  const showValues = values.length <= 12;
  // On a phone, label every other point when they would collide.
  const labelEvery = narrow && labels.length > 6 ? 2 : 1;

  const summary = `${chart.title ?? "Chart"}: ${labels.map((label, i) => `${label} ${values[i]}`).join(", ")}`;

  return (
    <figure
      className={cn(
        "not-prose my-7 rounded-2xl border border-edge bg-dots p-3 font-sans [background-size:16px_16px] sm:p-5",
        className
      )}
    >
      <div ref={boxRef}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={summary}
          className="block h-auto w-full overflow-visible"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-brand)" stopOpacity={0.42} />
              <stop offset="100%" stopColor="var(--color-brand)" stopOpacity={0} />
            </linearGradient>
          </defs>

          {chart.title && (
            <text
              x={width / 2}
              y={22}
              textAnchor="middle"
              className="fill-foreground font-semibold"
              fontSize={narrow ? 14 : 16}
            >
              {chart.title}
            </text>
          )}

          {gridSteps(yMin, yMax).map((step) => (
            <g key={step}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y(step)}
                y2={y(step)}
                className="stroke-border"
                strokeDasharray="3 5"
              />
              <text
                x={pad.left - 10}
                y={y(step)}
                dy="0.32em"
                textAnchor="end"
                className="fill-muted-foreground font-mono"
                fontSize={11}
              >
                {step}
              </text>
            </g>
          ))}

          {chart.yTitle && !narrow && (
            <text
              transform={`translate(14 ${pad.top + plotHeight / 2}) rotate(-90)`}
              textAnchor="middle"
              className="fill-muted-foreground font-mono"
              fontSize={11}
            >
              {chart.yTitle}
            </text>
          )}

          <path d={area} fill={`url(#${gradientId})`} />
          <path
            d={line}
            fill="none"
            stroke="var(--color-brand)"
            strokeWidth={2.5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {points.map(([px, py], index) => (
            <g key={labels[index]}>
              <circle
                cx={px}
                cy={py}
                r={5}
                className="fill-background"
                stroke="var(--color-brand)"
                strokeWidth={2.5}
              />
              {showValues && (
                <text
                  x={px}
                  y={py - 12}
                  textAnchor="middle"
                  className="fill-foreground font-medium font-mono"
                  fontSize={narrow ? 10 : 11}
                >
                  {values[index]}
                </text>
              )}
              {index % labelEvery === 0 && (
                <text
                  x={px}
                  y={baseline + 22}
                  textAnchor="middle"
                  className="fill-muted-foreground font-mono"
                  fontSize={11}
                >
                  {labels[index]}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </figure>
  );
}
