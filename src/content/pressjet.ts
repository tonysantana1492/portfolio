/** The PressJet highlight shown in the summary of the home page, the résumé and its PDF. */
export const PRESSJET = {
  url: "https://pressjet.dev/",
  label: "Most recently · Creator",
  description:
    "I built PressJet, a native Rust engine that generates, inspects and signs PDFs. It turns JSON or print HTML into paginated documents without a browser, gives coding agents a layout report they can act on, and signs with PAdES up to B-LTA. It runs as a CLI, an HTTP service, an MCP server, or in the browser through WebAssembly.",
  facts: [
    { value: "53 ms", label: "17-page invoice from JSON" },
    { value: "26 MiB", label: "sampled invoice container memory" },
    { value: "47 / 47", label: "synthetic lease pages matched by text" },
    { value: "B-LTA", label: "PAdES signatures" },
  ],
} as const;
