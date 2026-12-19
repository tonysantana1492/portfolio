"use client";
import { useState } from "react";

import { invoiceRun as run } from "@/content/pressjet";

export function InvoiceChart() {
  const [metric, setMetric] = useState<"ms" | "mib">("ms");
  const max = Math.max(...run.results.map((row) => row[metric]));
  return (
    <figure className="benchmark">
      <div className="section-line">
        <h4>Rendering a 500-item invoice</h4>
        <fieldset aria-label="Compare benchmark results" className="switch">
          <button type="button" aria-pressed={metric === "ms"} onClick={() => setMetric("ms")}>
            HTTP time
          </button>
          <button type="button" aria-pressed={metric === "mib"} onClick={() => setMetric("mib")}>
            Peak memory
          </button>
        </fieldset>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="measure">
          {metric === "ms"
            ? "Median time to receive the entire PDF"
            : "Median sampled peak container memory, including service and file cache"}{" "}
          · lower is better
        </p>
        <dl>
          {run.results.map((row) => (
            <div key={row.engine} className="bar-row">
              <dt>{row.engine}</dt>
              <dd>
                <span className="track" aria-hidden>
                  <span style={{ width: `${(row[metric] / max) * 100}%` }} />
                </span>
                {row[metric].toFixed(2)} {metric === "ms" ? "ms" : "MiB"}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption>
        {run.date} · One logical CPU (i7-1265U, Linux), 1 GiB per container. One warm-up and 21
        sequential requests per input, caching off. Memory sampled every 5 ms. Four results from the
        full run. Poppler checked items, totals and footers. The adapters produce different layouts.
      </figcaption>
      <div className="text-links">
        <a href={run.report}>Full results ↗</a>
        <a href={run.reproduce}>Reproduce ↗</a>
        <a href={run.csv}>Raw CSV ↗</a>
      </div>
    </figure>
  );
}
