export const series = {
  "PDF engines": [
    "why-i-built-pressjet",
    "building-a-native-pdf-engine",
    "pressjet-windowed-pagination",
    "pressjet-layout-report-for-agents",
    "pressjet-pades-signatures",
    "benchmarking-pdf-renderers",
    "pressjet-nine-days-nine-betas",
  ],
  "AI products": [
    "switching-ai-providers",
    "building-an-ai-agent-into-a-product",
    "ai-assistant-propose-review-undo",
  ],
  "Hauler prototypes": ["building-hauler-network", "offline-vehicle-release"],
  Infrastructure: ["monorepo-in-docker", "local-aws-with-floci", "print-pdf-in-vercel"],
  "Web & mobile": [
    "vite-to-tanstack-start",
    "lets0-next-to-tanstack",
    "android-blur-memory",
    "typed-translations",
  ],
};

type Study = {
  name: string;
  problem: string;
  steps: string[];
  choice: string;
  result: string;
  next: string;
};

export const studies: Record<string, Study> = {
  "building-a-native-pdf-engine": {
    name: "PressJet · document infrastructure",
    problem:
      "Would a legal team get the same clause on page 31 after moving a lease off Chromium? My first attempt added eight pages.",
    steps: ["JSON or print HTML", "Measure boxes & text", "Choose page breaks", "Write PDF bytes"],
    choice:
      "I kept one layout engine in Rust so I could compile it for the server and for browser previews with WebAssembly. That costs a first-load download and limits CSS support. For arbitrary websites I’d still print with a browser.",
    result:
      "The moving layout window brought the lease back from 55 pages to 47. Matching the words on each page caught broken pagination but couldn’t tell me if a signature line moved.",
    next: "Add visual checks for signature blocks and table boundaries alongside the text comparison.",
  },
  "offline-vehicle-release": {
    name: "Hauler Network · prototype",
    problem:
      "A driver needs permission to take a car in a garage where the dispatch server is unreachable.",
    steps: ["Issue while online", "Check trip & expiry", "Queue handover", "Sync on reconnect"],
    choice:
      "A live check would catch cancellations immediately. A signed, expiring credential lets the phone decide locally, but a cancellation can go unseen until the phone reconnects.",
    result:
      "The prototype separates local verification from server reconciliation. Two disconnected phones can’t guarantee a single handover between them. I have no field reliability figures yet.",
    next: "Test simultaneous handovers on two devices, clock drift and a cancellation during a network outage.",
  },
};
