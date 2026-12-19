const repo = "https://github.com/tonysantana1492/pressjet";
export const invoiceRun = {
  date: "December 18, 2026",
  report: `${repo}/blob/main/docs/performance.md#warm-http-renders`,
  reproduce: `${repo}/blob/main/bench/competitors/README.md`,
  csv: `${repo}/blob/main/bench/results/competitors-2026-12-18.csv`,
  results: [
    { engine: "PressJet JSON", ms: 40.07, mib: 17.18 },
    { engine: "PressJet HTML", ms: 77.37, mib: 16.97 },
    { engine: "jsPDF 4.2.1", ms: 156.91, mib: 56.43 },
    { engine: "Gotenberg 9.10.3", ms: 468.01, mib: 564.21 },
  ],
} as const;
const json = invoiceRun.results[0];
export const invoiceFinding = `A 500-item invoice from JSON took ${json.ms} ms over HTTP (median of 21 warm requests on one logical CPU, ${invoiceRun.date}). Median sampled peak container memory was ${json.mib} MiB.`;
