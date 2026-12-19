/** The PressJet highlight shown in the summary of the home page, the résumé and its PDF. */
export const PRESSJET = {
  url: "https://pressjet.dev/",
  label: "Creator · Rust & WebAssembly",
  description:
    "I built PressJet to turn JSON or print HTML into PDFs without running Chromium. The same Rust engine powers a web service and the résumé download on this site. When you download my résumé, WebAssembly lays out the pages and writes the PDF in your browser.",
  facts: [
    { value: "40.07 ms", label: "median for a 17-page JSON invoice" },
    { value: "17.18 MiB", label: "median sampled peak RAM" },
    { value: "47 / 47", label: "lease pages matched in a text test" },
    { value: "B-LTA", label: "PAdES signatures" },
  ],
} as const;
