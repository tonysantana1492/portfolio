// biome-ignore lint/suspicious/noExplicitAny: <explanation >
export interface Section<T = any> {
  id: string;
  name: string;
  columns: number;
  content?: string;
  visible: boolean;
  separateLinks: boolean;
  items: T[];
  icon: string;
}

export type TechStack = {
  key: string; // Unique identifier used to fetch the corresponding icon
  title: string; // Display name of the technology
  href: string; // Official website URL of the technology
  categories: string[];
};

export type SocialLink = {
  icon: string;
  title: string;
  description?: string;
  href: string;
};

export type Project = {
  resumeHighlights?: string[];
  resources?: { label: string; href: string }[];
  id: string;
  title: string;
  period: {
    start: string;
    end?: string;
  };
  link: string;
  skills: string[];
  description?: string;
  logo?: string;
  status?: "In development" | "Released" | "Live";
  isExpanded?: boolean;
};

export type ExperiencePosition = {
  id: string;
  title: string;
  employmentPeriod: {
    start: string;
    end?: string;
  };
  location?: string;
  employmentType?: string;
  description?: string;
  homeDescription?: string;
  icon?: string;
  skills?: string[];
  isExpanded?: boolean;
};

export type Experience = {
  id: string;
  companyName: string;
  companyLogo?: string;
  positions: ExperiencePosition[];
  isCurrentEmployer?: boolean;
  website?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  issuerLogoURL?: string;
  issuerIconName?: string;
  issueDate: string;
  credentialID: string;
  credentialURL: string;
};

export type Award = {
  id: string;
  prize: string;
  title: string;
  date: string;
  grade: string;
  description?: string;
  referenceLink?: string;
};

export type About = {
  id: string;
  title: string;
  icon?: string;
  content: string;
};

export interface Metadata {
  css: {
    value: string;
    visible: boolean;
  };
  page: {
    format: "a4" | "letter";
    margin: number; // in mm
    options: {
      breakLine: boolean;
      pageNumbers: boolean;
    };
  };
  theme: {
    text: string;
    primary: string;
    background: string;
  };
  template: string;
  typography: {
    font: {
      size: number; // in px
      family: string;
      subset:
        | "latin"
        | "latin-ext"
        | "cyrillic"
        | "cyrillic-ext"
        | "greek"
        | "greek-ext"
        | "vietnamese"
        | "devanagari"
        | "hebrew"
        | "arabic";
      variants: ("regular" | "italic" | "700" | "700italic")[];
    };
    hideIcons: boolean;
    lineHeight: number; // e.g., 1.5, 1.75
    underlineLinks: boolean;
  };
}

export interface IProfile {
  resume: {
    slug: string;
    credentials: { name: string; url?: string }[];
  };
  id: string;
  dateCreated: string;
  dateUpdated: string;
  dateDeleted: string;
  isActive: boolean;
  firstName: string;
  lastName: string;
  displayName: string;
  username: string;
  gender: string;
  pronouns: string;
  bio: string;
  flipSentences: string[];
  twitterUsername: string;
  githubUserName: string;
  linkedinUserName?: string;
  linkedinId?: string;
  address: string;
  phoneNumber: string; // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  email: string; // base64 encoded
  website: string;
  otherWebsites: string[];
  jobTitle: string;
  avatar: string;
  ogImage: string;
  keywords: string[];
  metadata: Metadata;
  // SECTIONS
  sections: {
    about?: Section;
    awards?: Section<Award>;
    techStack?: Section<TechStack>;
    projects?: Section<Project>;
    experiences?: Section<Experience>;
    educations?: Section<Experience>;
    certifications?: Section<Certification>;
    socialLinks?: Section<SocialLink>;
  };
}

/** The year I started working in technology as a network administrator. */
export const CAREER_START_YEAR = 2016;

const SOFTWARE_START = "05.2018";

export function softwareYears(profile: IProfile) {
  const [year, month] = profile.dateUpdated.split("-").map(Number);
  const [startMonth, startYear] = SOFTWARE_START.split(".").map(Number);
  return year - startYear - Number(month < startMonth);
}

export const FEATURED_ARTICLES = [
  "building-a-native-pdf-engine",
  "switching-ai-providers",
  "pressjet-windowed-pagination",
  "ai-assistant-propose-review-undo",
  "benchmarking-pdf-renderers",
  "offline-vehicle-release",
  "android-blur-memory",
] as const;

export const CAREER_IMPACT = {
  deployment: { value: "70%", label: "less deployment time at Falabella" },
  clinicalAI: {
    value: "AI",
    label: "drafts appointment notes for clinician review in OfficePuzzle",
  },
} as const;

export const PRESSJET_MEMORY_BENCHMARK = {
  value: "96%",
  label: "PressJet: lower median peak memory vs. Gotenberg (47 pages)",
} as const;

const OFFICEPUZZLE_HIGHLIGHTS = {
  noteGenerator:
    "Built the Appointment Note Generator, which checks session data and drafts a note for the clinician to review before it enters the record.",
  identityAndOnboarding:
    "Delivered SAML and OpenID Connect sign-in, agency self-registration and a drag-and-drop website builder.",
} as const;

export const PRESSJET_TIME_BENCHMARK = {
  value: "80%",
  label: "less time with PressJet vs. Gotenberg (17-page HTML invoice)",
} as const;

/** Dated source snapshots; live package activity is optional and never substitutes estimates. */
export const OPEN_SOURCE_PACKAGES = [
  {
    name: "sonner-ssr",
    title: "Sonner SSR",
    description:
      "Notifications your server controls, for Next.js, React, Vue, Svelte, Angular and plain HTML.",
    version: "2.4.0",
    date: "2026-12-22",
    license: "MIT",
    repository: "https://github.com/tonysantana1492/sonner-ssr",
    npm: "https://www.npmjs.com/package/sonner-ssr",
    website: "https://tonysantana1492.github.io/sonner-ssr/",
    docs: "https://tonysantana1492.github.io/sonner-ssr/docs/",
    demo: "https://tonysantana1492.github.io/sonner-ssr/playground.html",
  },
  {
    name: "tsscmp-js",
    title: "tsscmp-js",
    description:
      "This zero-dependency JavaScript library compares secrets as strings or bytes and lets applications accept both old and new keys during rotation.",
    version: "2.0.1",
    date: "2026-12-19",
    license: "MIT",
    repository: "https://github.com/tonysantana1492/tsscmp-js",
    npm: "https://www.npmjs.com/package/tsscmp-js",
    website: "https://tonysantana1492.github.io/tsscmp-js/",
    demo: "https://tonysantana1492.github.io/tsscmp-js/#examples",
  },
] as const;

const [SONNER_SSR, TSSCMP] = OPEN_SOURCE_PACKAGES;

export const ENGINEERING_FOCUS = [
  {
    key: "ai",
    title: "AI in products",
    text: "I connect AI assistants to the data and actions people already use, with human review before changes take effect.",
    article: "ai-assistant-propose-review-undo",
  },
  {
    key: "documents",
    title: "Systems & performance",
    text: "PDF pagination, resource limits and digital signatures in Rust and WebAssembly.",
    article: "pressjet-windowed-pagination",
  },
  {
    key: "platforms",
    title: "Product engineering",
    text: "Offline mobile workflows, payments, multi-tenant APIs and cloud infrastructure.",
    article: "offline-vehicle-release",
  },
] as const;

export const SKILL_GROUPS = [
  { key: "AI", label: "AI & agent systems", article: "switching-ai-providers" },
  {
    key: "Languages",
    label: "Programming languages & runtimes",
    article: "building-a-native-pdf-engine",
  },
  { key: "Architecture", label: "Software architecture", article: "monorepo-in-docker" },
  { key: "Backend", label: "Backend", article: "identifier-first-authentication" },
  { key: "Data", label: "Data", article: "one-credit-ledger-three-payment-providers" },
  { key: "Cloud & DevOps", label: "Infrastructure & DevOps", article: "monorepo-in-docker" },
  { key: "Frontend", label: "Frontend", article: "lets0-next-to-tanstack" },
  { key: "Mobile", label: "Mobile", article: "offline-vehicle-release" },
  { key: "Testing", label: "Testing & quality", article: "benchmarking-pdf-renderers" },
] as const;

export function groupSkills(profile: IProfile) {
  const items = profile.sections.techStack?.items ?? [];
  return SKILL_GROUPS.map((group) => ({
    ...group,
    items: items.filter((item) => {
      const category = ["graphql", "kafka"].includes(item.key)
        ? "Architecture"
        : item.key === "webassembly"
          ? "Languages"
          : item.categories[0];
      return category === group.key;
    }),
  })).filter((group) => group.items.length);
}

export function resumeSummary(profile: IProfile) {
  return (profile.sections.about?.content ?? "").replaceAll("**", "").replace(/\s+/g, " ").trim();
}

export function resumeProjects(profile: IProfile) {
  const projects = profile.sections.projects;
  if (!projects?.visible) return [];
  return projects.items.filter(
    (project) => project.status !== "In development" && project.resumeHighlights?.length
  );
}

export const PROFILE: IProfile = {
  resume: {
    slug: "tony-santana",
    credentials: [],
  },
  // BASE
  id: "123456789",
  dateCreated: "2025-09-23",
  dateUpdated: "2026-12-26",
  dateDeleted: "",
  isActive: true,

  // BASICS
  firstName: "Tony",
  lastName: "Santana",
  displayName: "Tony Santana",
  username: "tonysantana1492",
  gender: "male",
  pronouns: "he/him",
  bio: "Senior Software Engineer in Miami building AI products for healthcare and PressJet, a PDF engine in Rust.",
  flipSentences: [
    "Senior Software Engineer",
    "I build AI products for healthcare",
    "I built PressJet in Rust",
  ],
  twitterUsername: "@tonysantana1492",
  githubUserName: "tonysantana1492",
  linkedinUserName: "tonysantana1492",
  address: "Miami, USA",
  phoneNumber: "KzEgNzg2IDczNSA3NzQ5", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  email: "dG9ueXNhbnRhbmExNDkyQGdtYWlsLmNvbQ==", // base64 encoded
  website: "https://tonysantana.dev",
  otherWebsites: [],
  jobTitle: "Senior Software Engineer & Product Builder",
  avatar: "/images/avatar.webp",
  ogImage: "/images/avatar.webp",
  keywords: [
    "senior software engineer",
    "fullstack",
    "project manager",
    "react",
    "next",
    "node",
    "nestjs",
    "typescript",
    "javascript",
    "sql",
    "mongodb",
    "aws",
    "docker",
    "rust",
    "webassembly",
    "react native",
    "model context protocol",
    "agent tool calling",
    "mobile billing",
    "pdf rendering",
    "clean code",
    "open source",
  ],
  metadata: {
    css: {
      value: "* {\n\toutline: 1px solid #000;\n\toutline-offset: 4px;\n}",
      visible: false,
    },
    page: {
      format: "a4",
      margin: 14,
      options: {
        breakLine: true,
        pageNumbers: true,
      },
    },
    theme: {
      text: "#000000",
      primary: "#dc2626",
      background: "#ffffff",
    },
    template: "ditto",
    typography: {
      font: {
        size: 13,
        family: "Arial",
        subset: "latin",
        variants: ["regular"],
      },
      hideIcons: false,
      lineHeight: 1.75,
      underlineLinks: true,
    },
  },

  // SECTIONS
  sections: {
    about: {
      id: "about",
      name: "Summary",
      icon: "user",
      columns: 1,
      visible: true,
      separateLinks: false,
      content: `I'm a **Senior Software Engineer and Product Builder** with 8+ years of experience building software across healthcare, enterprise platforms and developer infrastructure.

At OfficePuzzle, I led development of a shared AI platform for healthcare and delivered business-critical systems spanning clinical documentation, payments, workforce management and identity.

I'm also the creator of **PressJet**, a native PDF engine written in Rust. I combine software architecture, full-stack engineering and product thinking to build reliable, scalable systems.`,
      items: [],
    },
    techStack: {
      id: "tech-stack",
      name: "Technical Skills",
      icon: "ts",
      columns: 1,
      visible: true,
      separateLinks: false,
      items: [
        {
          key: "typescript",
          title: "TypeScript",
          href: "https://www.typescriptlang.org/",
          categories: ["Languages"],
        },
        {
          key: "javascript",
          title: "JavaScript",
          href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
          categories: ["Languages"],
        },
        {
          key: "rust",
          title: "Rust",
          href: "https://www.rust-lang.org/",
          categories: ["Languages"],
        },
        {
          key: "sql",
          title: "SQL",
          href: "https://www.postgresql.org/docs/current/sql.html",
          categories: ["Languages"],
        },
        {
          key: "python",
          title: "Python",
          href: "https://www.python.org/",
          categories: ["Languages"],
        },
        {
          key: "php",
          title: "PHP",
          href: "https://www.php.net/",
          categories: ["Languages"],
        },
        {
          key: "react",
          title: "React",
          href: "https://react.dev/",
          categories: ["Frontend"],
        },
        {
          key: "next-js",
          title: "Next.js",
          href: "https://nextjs.org/",
          categories: ["Frontend"],
        },
        {
          key: "vue-js",
          title: "Vue.js",
          href: "https://vuejs.org/",
          categories: ["Frontend"],
        },
        {
          key: "nuxt",
          title: "Nuxt",
          href: "https://nuxt.com/",
          categories: ["Frontend"],
        },
        {
          key: "astro",
          title: "Astro",
          href: "https://astro.build/",
          categories: ["Frontend"],
        },
        {
          key: "tailwind-css",
          title: "Tailwind CSS",
          href: "https://tailwindcss.com/",
          categories: ["Frontend"],
        },
        {
          key: "redux",
          title: "Redux",
          href: "https://redux.js.org/",
          categories: ["Frontend"],
        },
        {
          key: "react-native",
          title: "React Native",
          href: "https://reactnative.dev/",
          categories: ["Mobile"],
        },
        {
          key: "expo",
          title: "Expo",
          href: "https://expo.dev/",
          categories: ["Mobile"],
        },
        {
          key: "node-js",
          title: "Node.js",
          href: "https://nodejs.org/",
          categories: ["Backend"],
        },
        {
          key: "nestjs",
          title: "NestJS",
          href: "https://nestjs.com/",
          categories: ["Backend"],
        },
        {
          key: "express",
          title: "Express",
          href: "https://expressjs.com",
          categories: ["Backend"],
        },
        {
          key: "symfony",
          title: "Symfony",
          href: "https://symfony.com/",
          categories: ["Backend"],
        },
        {
          key: "doctrine",
          title: "Doctrine",
          href: "https://www.doctrine-project.org/",
          categories: ["Backend"],
        },
        {
          key: "multi-tenant-systems",
          title: "Multi-tenant systems",
          href: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview",
          categories: ["Architecture"],
        },
        {
          key: "saml",
          title: "SAML",
          href: "https://www.oasis-open.org/standard/saml/",
          categories: ["Architecture"],
        },
        {
          key: "openid-connect",
          title: "OpenID Connect",
          href: "https://openid.net/developers/how-connect-works/",
          categories: ["Architecture"],
        },
        {
          key: "graphql",
          title: "GraphQL",
          href: "https://graphql.org/",
          categories: ["Backend"],
        },
        {
          key: "kafka",
          title: "Apache Kafka",
          href: "https://kafka.apache.org",
          categories: ["Backend"],
        },
        {
          key: "stripe",
          title: "Stripe",
          href: "https://stripe.com/",
          categories: ["Backend"],
        },
        {
          key: "webassembly",
          title: "WebAssembly",
          href: "https://webassembly.org/",
          categories: ["Backend"],
        },
        {
          key: "postgresql",
          title: "PostgreSQL",
          href: "https://www.postgresql.org/",
          categories: ["Data"],
        },
        {
          key: "mysql",
          title: "MySQL",
          href: "https://www.mysql.com/",
          categories: ["Data"],
        },
        {
          key: "mongodb",
          title: "MongoDB",
          href: "https://www.mongodb.com/",
          categories: ["Data"],
        },
        {
          key: "redis",
          title: "Redis",
          href: "https://redis.io/",
          categories: ["Data"],
        },
        {
          key: "elasticsearch",
          title: "Elasticsearch",
          href: "https://www.elastic.co/elasticsearch",
          categories: ["Data"],
        },
        {
          key: "kibana",
          title: "Kibana",
          href: "https://www.elastic.co/kibana",
          categories: ["Data"],
        },
        {
          key: "aws",
          title: "AWS",
          href: "https://aws.amazon.com/",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "gcp",
          title: "GCP",
          href: "https://cloud.google.com",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "docker",
          title: "Docker",
          href: "https://www.docker.com/",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "kubernetes",
          title: "Kubernetes",
          href: "https://kubernetes.io/",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "github-actions",
          title: "GitHub Actions",
          href: "https://github.com/features/actions",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "linux",
          title: "Linux",
          href: "https://www.kernel.org/",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "git",
          title: "Git",
          href: "https://git-scm.com/",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "openai",
          title: "OpenAI",
          href: "https://platform.openai.com/",
          categories: ["AI"],
        },
        {
          key: "claude",
          title: "Claude",
          href: "https://www.anthropic.com/claude",
          categories: ["AI"],
        },
        {
          key: "aws-bedrock",
          title: "AWS Bedrock",
          href: "https://aws.amazon.com/bedrock/",
          categories: ["AI"],
        },
        {
          key: "langgraph",
          title: "LangGraph",
          href: "https://www.langchain.com/langgraph",
          categories: ["AI"],
        },
        {
          key: "mcp",
          title: "MCP",
          href: "https://modelcontextprotocol.io/",
          categories: ["AI"],
        },
        {
          key: "gemini",
          title: "Gemini",
          href: "https://ai.google.dev/",
          categories: ["AI"],
        },
        { key: "jest", title: "Jest", href: "https://jestjs.io", categories: ["Testing"] },
        { key: "vitest", title: "Vitest", href: "https://vitest.dev", categories: ["Testing"] },
        {
          key: "cypress",
          title: "Cypress",
          href: "https://www.cypress.io",
          categories: ["Testing"],
        },
        {
          key: "playwright",
          title: "Playwright",
          href: "https://playwright.dev",
          categories: ["Testing"],
        },
      ],
    },
    projects: {
      id: "projects",
      name: "Projects",
      columns: 1,
      visible: true,
      separateLinks: false,
      icon: "project",
      items: [
        {
          id: "pressjet",
          title: "PressJet",
          status: "Released",
          resources: [
            { label: "Engineering case study →", href: "/blog/building-a-native-pdf-engine" },
            { label: "Try the editor ↗", href: "https://pressjet.dev/playground/" },
            { label: "Source & license ↗", href: "https://github.com/tonysantana1492/pressjet" },
          ],
          resumeHighlights: [
            "Built a Rust engine that turns JSON or HTML into paginated PDFs without Chromium.",
            "Integrated the WebAssembly build into this portfolio, with the same renderer on the server.",
            `Measured ${PRESSJET_MEMORY_BENCHMARK.value} lower median peak memory than Gotenberg on a synthetic 47-page HTML lease (22.4 vs. 569.2 MiB). Page counts and normalized text matched across all 47 pages.`,
          ],
          period: {
            start: "11.2026",
          },
          link: "https://pressjet.dev/",
          logo: "/images/projects/pressjet.svg",
          skills: ["Rust", "WebAssembly", "PDF", "PAdES", "MCP", "OpenAPI", "Docker", "Helm"],
          isExpanded: true,
          description: `I built PressJet to generate invoices, leases and reports without Chromium. Download my résumé to try it. The same Rust engine runs in the browser through WebAssembly and on the server.

- **Pagination.** A moving window keeps table headers with their rows without laying out the entire document before the first page.
- **Performance.** On a 47-page synthetic HTML lease, PressJet used 22.4 MiB versus 569.2 MiB for Gotenberg (median peak memory across seven runs per engine). Both outputs matched in page count and normalized text.
- **Document workflows.** The engine supports tagged PDFs, PAdES signatures and layout reports that point to the element a developer needs to fix.`,
        },
        {
          id: SONNER_SSR.name,
          title: SONNER_SSR.title,
          status: "Released",
          period: { start: "02.2025" },
          link: SONNER_SSR.website,
          logo: "/images/projects/sonner-ssr.svg",
          skills: [
            "TypeScript",
            "React",
            "Next.js",
            "Web Components",
            "Server Actions",
            "SSE",
            "WebSockets",
            "Web Crypto",
          ],
          resources: [
            { label: "Docs ↗", href: SONNER_SSR.docs },
            { label: "Playground ↗", href: SONNER_SSR.demo },
            { label: "npm package ↗", href: SONNER_SSR.npm },
            { label: "Source ↗", href: SONNER_SSR.repository },
          ],
          resumeHighlights: [
            `Built Sonner SSR v${SONNER_SSR.version} for server-driven notifications, live task updates and approvals that return to the server, in Next.js, React, Vue, Svelte, Angular and plain HTML.`,
          ],
          isExpanded: true,
          description: `One line on your server puts a message on the screen, and the server can change it, take it back and hear the answer. Sonner SSR works with Next.js, React, Vue, Svelte, Angular and plain HTML, and any backend that answers with JSON.

- **On this site.** I use Sonner SSR to confirm copied links and show progress while PressJet generates my résumé PDF.
- **Live jobs.** A background job updates a single card over SSE or WebSockets as it moves through each step.
- **Redirects.** A signed, short-lived cookie carries a confirmation message from a Server Action to the next page.
- **Answers that come back.** A card can ask for approval or missing details, and the reply returns to the server. Pending requests wait in the Inbox.
- **Small footprint.** In v${SONNER_SSR.version}, the toast and Toaster weigh 5.9 kB gzipped, with no required runtime dependencies.`,
        },
        {
          id: TSSCMP.name,
          title: TSSCMP.title,
          status: "Released",
          period: { start: "03.2024" },
          link: TSSCMP.website,
          logo: "/images/projects/tsscmp-js.svg",
          skills: ["JavaScript", "TypeScript", "Node.js", "Web Crypto", "npm"],
          resources: [
            { label: "npm package ↗", href: TSSCMP.npm },
            { label: "Key rotation demo ↗", href: TSSCMP.demo },
            { label: "Source code ↗", href: TSSCMP.repository },
          ],
          isExpanded: true,
          description: `${TSSCMP.description} For example, an API can keep existing clients working while they switch keys, then retire the old key.

- **Migration.** On Node.js 22+, an npm alias lets existing tsscmp callers keep their imports and synchronous boolean result.
- **TypeScript.** Version ${TSSCMP.version} adds callable types for CommonJS projects using legacy Node module resolution and esModuleInterop.`,
        },
        {
          id: "tonysantana.dev",
          title: "tonysantana.dev",
          status: "Live",
          period: {
            start: "01.2025",
          },
          link: "https://github.com/tonysantana1492/portfolio",
          skills: [
            "Public Source Code",
            "Next.js 16",
            "Tailwind CSS v4",
            "Radix UI",
            "Motion",
            "shadcn/ui",
            "Component Registry",
            "Vercel",
          ],
          isExpanded: true,
          description: `I use this site to share engineering decisions, publish reusable components and test my own tools. The résumé download runs PressJet in your browser using WebAssembly.`,
        },
      ],
    },
    experiences: {
      id: "experiences",
      name: "Experience",
      columns: 1,
      visible: true,
      separateLinks: false,
      icon: "BriefcaseBusinessIcon",
      items: [
        {
          id: "officepuzzle",
          companyName: "OfficePuzzle",
          website: "https://officepuzzle.com",
          companyLogo: "/images/companies/officepuzzle.webp",
          positions: [
            {
              id: "1",
              title: "Senior Software Engineer",
              employmentPeriod: {
                start: "09.2024",
              },
              location: "Miami, USA",
              employmentType: "Full-time",
              icon: "code",
              description: `- ${OFFICEPUZZLE_HIGHLIGHTS.noteGenerator}
- Led the development of a centralized, multi-provider AI platform on OpenAI and AWS Bedrock, with a model catalog, versioned pricing, per-tenant usage metering, cost attribution and credit tracking.
- Built a permission-aware AI assistant integrating 19 Model Context Protocol (MCP) tools, with human-in-the-loop approvals and authorization checks before executing data mutations.
- Developed a 143-case AI evaluation framework to benchmark models, detect behavioral regressions and support model selection.
- Built timesheets with overtime rules for 50 states, DC and 5 US territories, and Stripe webhooks that reopen invoices after failed or disputed payments.
- ${OFFICEPUZZLE_HIGHLIGHTS.identityAndOnboarding}
- Strengthened multi-tenant security through improved authorization controls, tenant isolation and application security hardening.`,
              homeDescription: `- ${OFFICEPUZZLE_HIGHLIGHTS.noteGenerator}
- Led development of a centralized, multi-provider AI platform and a permission-aware assistant with 19 MCP tools and human-in-the-loop approvals.
- Built timesheets with overtime rules across US states and territories, and Stripe webhooks for failed and disputed payments.
- ${OFFICEPUZZLE_HIGHLIGHTS.identityAndOnboarding}`,
              skills: [
                "PHP",
                "Symfony",
                "TypeScript",
                "Vue.js",
                "Nuxt",
                "MongoDB",
                "AWS Bedrock",
                "MCP",
                "Stripe",
                "SAML/OIDC",
                "Docker",
              ],
              isExpanded: true,
            },
          ],
          isCurrentEmployer: true,
        },
        {
          id: "falabella",
          companyName: "Falabella",
          website: "https://www.falabella.com",
          companyLogo: "/images/link-icons/falabella.webp",
          positions: [
            {
              id: "2",
              title: "Senior Software Engineer",
              location: "Remote",
              employmentPeriod: {
                start: "11.2023",
                end: "08.2024",
              },
              employmentType: "Full-time",
              icon: "code",
              description: `- Improved the CI/CD pipeline with the engineering team, cutting deployment time by ${CAREER_IMPACT.deployment.value}.
- Partnered with product and engineering teams to prioritize SCC platform performance improvements across the React UI and NestJS services.`,
              skills: [
                "TypeScript",
                "React",
                "NestJS",
                "GraphQL",
                "PostgreSQL",
                "GCP",
                "GitLab",
                "CI/CD",
              ],
              isExpanded: true,
            },
          ],
        },
        {
          id: "can",
          companyName: "Cuban Air Navigation Company",
          website: "https://www.can.com",
          positions: [
            {
              id: "3",
              title: "Software Engineer",
              location: "Havana, Cuba",
              employmentPeriod: {
                start: SOFTWARE_START,
                end: "10.2023",
              },
              employmentType: "Full-time",
              icon: "code",
              description: `- Built an inventory system covering 2,000+ devices and 50 IT services.
- Centralized logs from four production applications in Elasticsearch and Kibana.
- Automated HR reporting and built a system for tracking company objectives and related tasks.`,
              skills: [
                "TypeScript",
                "Node.js",
                "NestJS",
                "PostgreSQL",
                "Apache Kafka",
                "Elasticsearch",
                "Kibana",
              ],
              isExpanded: true,
            },
            {
              id: "4",
              title: "Network Administrator",
              employmentPeriod: {
                start: "09.2016",
                end: "04.2018",
              },
              employmentType: "Full-time",
              icon: "business",
              description: `- Virtualized servers with Proxmox to reduce setup time and hardware costs.
- Connected document signing to Active Directory so staff could sign with their existing identities.`,
              skills: ["Proxmox", "Virtualization", "Active Directory", "Linux", "Networking"],
            },
          ],
        },
      ],
    },
    educations: {
      id: "educations",
      name: "Education",
      columns: 1,
      visible: true,
      separateLinks: false,
      icon: "GraduationCapIcon",
      items: [
        {
          id: "education",
          companyName: `Technological University of Havana “José Antonio Echeverría” (CUJAE)`,
          website: "https://www.cujae.edu.cu",
          positions: [
            {
              id: "1",
              title: "Telecommunications and Electronics Engineer",
              location: "Havana, Cuba",
              employmentPeriod: {
                start: "09.2011",
                end: "06.2016",
              },
              icon: "GraduationCapIcon",
              description: `Bachelor's degree in Telecommunications and Electronics Engineering.`,
              skills: ["Electronics", "Telecommunications", "Mathematics", "Systems Design"],
              isExpanded: true,
            },
          ],
        },
      ],
    },
    // certifications: {
    //   id: "certifications",
    //   name: "Certifications",
    //   columns: 1,
    //   visible: true,
    //   separateLinks: false,
    //   icon: "certificate",
    //   items: [
    //     {
    //       title: "Certificate of Trademark Registration No. 543682",
    //       issuer: "Intellectual Property Office of Viet Nam",
    //       issuerLogoURL: "companies/ipvietnam.webp",
    //       issueDate: "2025-05-08",
    //       credentialID: "543682",
    //       credentialURL:
    //         "https://drive.google.com/file/d/1x7YzlK1kyz16h28ux9k3KAwnZFAabsvq/view?usp=sharing",
    //     },
    //     {
    //       title: "Google Code-in 2016",
    //       issuer: "Google",
    //       issuerIconName: "google",
    //       issueDate: "2017-01-16",
    //       credentialID: "",
    //       credentialURL:
    //         "https://drive.google.com/file/d/162RXtAVIZEvfx6LvP3xeBj-cSI9ZpPUX/view?usp=sharing",
    //     },
    //   ],
    // },
    // awards: {
    //   id: "awards",
    //   name: "Awards & Honors",
    //   columns: 1,
    //   visible: true,
    //   separateLinks: false,
    //   icon: "award",
    //   items: [
    //     {
    //       id: "a144bd19-3706-4e4c-ba22-0e0d8302642a",
    //       prize: "1st Prize",
    //       title: "Can Tho City Young Informatics Contest 2014",
    //       date: "2014-05",
    //       grade: "Grade 8",
    //       description:
    //         "- Field: Creative Software\n- Project: Website Hành Trình Khám Phá Miền Tây",
    //       referenceLink:
    //         "https://drive.google.com/file/d/16bia3XoeVbSlfvg4FzVapQf3LVI8wUA-/view?usp=sharing",
    //     },
    //     {
    //       id: "d9dc1a25-7976-47f8-925e-051285822d54",
    //       prize: "Consolation Prize",
    //       title: "National Young Informatics Contest 2014",
    //       date: "2014-09",
    //       grade: "Grade 8",
    //       description:
    //         "- Organized in Hanoi\n- Field: Creative Software\n- Project: Website Hành Trình Khám Phá Miền Tây",
    //       referenceLink:
    //         "https://drive.google.com/file/d/16OOVuKBxFAnROU-pmhkDFkbljkmeO-kc/view?usp=sharing",
    //     },
    //   ],
    // },
    socialLinks: {
      id: "social-links",
      name: "Social Links",
      columns: 1,
      visible: true,
      separateLinks: true,
      icon: "Facebook",
      items: [
        {
          icon: "/images/link-icons/linkedin.webp",
          title: "LinkedIn",
          description: "tonysantana1492",
          href: "https://linkedin.com/in/tonysantana1492",
        },
        {
          icon: "/images/link-icons/github.webp",
          title: "GitHub",
          description: "tonysantana1492",
          href: "https://github.com/tonysantana1492",
        },
        {
          icon: "/images/link-icons/x.webp",
          title: "X",
          description: "@tonysantana1492",
          href: "https://x.com/tonysantana1492",
        },
        {
          icon: "/images/link-icons/devto.webp",
          title: "DEV",
          description: "tonysantana1492",
          href: "https://dev.to/tonysantana1492",
        },
      ],
    },
  },
};
