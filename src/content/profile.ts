import { invoiceFinding } from "./pressjet";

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
  status?: "In development";
  decision?: string;
  details?: [string, string][];
  evidence?: string;
  resumeText?: string;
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
  introduction: string;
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

export const PROFILE: IProfile = {
  // BASE
  id: "123456789",
  dateCreated: "2025-09-23",
  dateUpdated: "2026-12-18",
  dateDeleted: "",
  isActive: true,

  // BASICS
  firstName: "Tony",
  lastName: "Santana",
  displayName: "Tony Santana",
  username: "tonysantana1492",
  gender: "male",
  pronouns: "he/him",
  bio: "Tony Santana is a Senior Software Engineer & Product Builder in Miami working on clinical AI, vehicle transport software and a native PDF engine in Rust.",
  introduction:
    "I build AI tools for clinical teams, software for vehicle carriers, and a Rust engine that turns data into PDFs.",
  twitterUsername: "@tonysantana1492",
  githubUserName: "tonysantana1492",
  linkedinUserName: "tonysantana1492",
  address: "Miami, FL",
  phoneNumber: "KzEgNzg2IDczNSA3NzQ5", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  email: "dG9ueXNhbnRhbmExNDkyQGdtYWlsLmNvbQ==", // base64 encoded
  website: "https://www.tonysantana.dev",
  otherWebsites: [],
  jobTitle: "Senior Software Engineer & Product Builder",
  avatar: "/images/avatar.webp",
  ogImage: "/images/avatar.webp",
  keywords: [
    "senior software engineer",
    "product engineering",
    "applied AI",
    "software architecture",
    "performance engineering",
    "cloud infrastructure",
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
      content: `I started out running networks in 2016 and moved into software engineering in 2018. I still think like the person who gets called when a system stops working.

That shapes the products I build. A driver needs to release a vehicle with no signal. A clinician needs to review what an assistant wrote. A PDF service needs to finish a long invoice within a memory limit. I design the workflow, build the services behind it and test what happens when those constraints collide.`,
      items: [],
    },
    techStack: {
      id: "tech-stack",
      name: "Engineering expertise",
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
          key: "rust",
          title: "Rust",
          href: "https://www.rust-lang.org/",
          categories: ["Languages"],
        },
        {
          key: "php",
          title: "PHP",
          href: "https://www.php.net/",
          categories: ["Languages"],
        },
        {
          key: "python",
          title: "Python",
          href: "https://www.python.org/",
          categories: ["Languages"],
        },
        {
          key: "webassembly",
          title: "WebAssembly",
          href: "https://webassembly.org/",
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
          key: "preact",
          title: "Preact",
          href: "https://preactjs.com/",
          categories: ["Frontend"],
        },
        {
          key: "tanstack-start",
          title: "TanStack Start",
          href: "https://tanstack.com/start",
          categories: ["Frontend"],
        },
        {
          key: "tailwind-css",
          title: "Tailwind CSS",
          href: "https://tailwindcss.com/",
          categories: ["Frontend"],
        },
        {
          key: "shadcn-ui",
          title: "shadcn/ui",
          href: "https://ui.shadcn.com/",
          categories: ["Frontend"],
        },
        {
          key: "radix-ui",
          title: "Radix UI",
          href: "https://www.radix-ui.com/",
          categories: ["Frontend"],
        },
        {
          key: "redux",
          title: "Redux",
          href: "https://redux.js.org/",
          categories: ["Frontend"],
        },
        {
          key: "react-router",
          title: "React Router",
          href: "https://reactrouter.com/",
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
          key: "app-store",
          title: "App Store",
          href: "https://developer.apple.com/storekit/",
          categories: ["Mobile"],
        },
        {
          key: "google-play",
          title: "Google Play",
          href: "https://developer.android.com/google/play/billing",
          categories: ["Mobile"],
        },
        {
          key: "node-js",
          title: "Node.js",
          href: "https://nodejs.org/",
          categories: ["Backend"],
        },
        {
          key: "bun",
          title: "Bun",
          href: "https://bun.sh/",
          categories: ["Backend"],
        },
        {
          key: "nestjs",
          title: "NestJS",
          href: "https://nestjs.com/",
          categories: ["Backend"],
        },
        {
          key: "graphql",
          title: "GraphQL",
          href: "https://graphql.org/",
          categories: ["Backend"],
        },
        {
          key: "stripe",
          title: "Stripe",
          href: "https://stripe.com/",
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
          key: "aws",
          title: "AWS",
          href: "https://aws.amazon.com/",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "kubernetes",
          title: "Kubernetes",
          href: "https://kubernetes.io/",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "docker",
          title: "Docker",
          href: "https://www.docker.com/",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "cloudflare",
          title: "Cloudflare",
          href: "https://www.cloudflare.com/",
          categories: ["Cloud & DevOps"],
        },
        {
          key: "vercel",
          title: "Vercel",
          href: "https://vercel.com/",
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
          key: "gemini",
          title: "Gemini",
          href: "https://ai.google.dev/",
          categories: ["AI"],
        },
        {
          key: "aws-bedrock",
          title: "AWS Bedrock",
          href: "https://aws.amazon.com/bedrock/",
          categories: ["AI"],
        },
        {
          key: "langchain",
          title: "LangChain",
          href: "https://www.langchain.com/",
          categories: ["AI"],
        },
        {
          key: "langgraph",
          title: "LangGraph",
          href: "https://www.langchain.com/langgraph",
          categories: ["AI"],
        },
        {
          key: "n8n",
          title: "n8n",
          href: "https://n8n.io/",
          categories: ["AI"],
        },
        {
          key: "mcp",
          title: "MCP",
          href: "https://modelcontextprotocol.io/",
          categories: ["AI"],
        },
        {
          key: "ollama",
          title: "Ollama",
          href: "https://ollama.com/",
          categories: ["AI"],
        },
        {
          key: "figma",
          title: "Figma",
          href: "https://www.figma.com/",
          categories: ["Design"],
        },
      ],
    },
    projects: {
      id: "projects",
      name: "Selected work",
      columns: 1,
      visible: true,
      separateLinks: false,
      icon: "project",
      items: [
        {
          id: "pressjet",
          title: "PressJet",
          period: {
            start: "11.2026",
          },
          link: "https://pressjet.dev/",
          logo: "/images/projects/pressjet.svg",
          skills: ["Rust", "WebAssembly", "PDF", "PAdES", "MCP", "OpenAPI", "Docker", "Helm"],
          isExpanded: true,
          resumeText:
            "Built a native Rust engine that paginates JSON and print HTML without Chromium. Added WebAssembly support, digital signatures and layout diagnostics for AI agents.",
          description:
            "I built a PDF engine in Rust that lays out JSON and print HTML, paginates the result and writes the PDF without Chromium.",
          decision:
            "Both inputs compile to the same document model. I use a moving window for long tables so the engine can repeat headers and keep rows together without laying out the entire table at once.",
          details: [
            [
              "Document integrity",
              "PressJet supports PDF/A and tagged PDF/UA output and PAdES signatures from B-B through B-LTA. Conformance depends on the document and profile. Signature validation depends on the configured trust roots.",
            ],
            [
              "Integration",
              "The same engine runs behind a CLI, an HTTP service and WebAssembly in the browser. SDKs include TypeScript, Python, Go and PHP. MCP tools give agents a layout report with JSON Pointers so they can locate and correct a failing element.",
            ],
          ],
          evidence: invoiceFinding,
        },
        {
          id: "hauler-network",
          title: "Hauler Network",
          period: {
            start: "08.2026",
          },
          link: "/blog/building-hauler-network",
          logo: "/images/projects/hauler-network.webp",
          status: "In development",
          skills: [
            "TypeScript",
            "NestJS",
            "MongoDB",
            "Expo",
            "React Native",
            "Astro",
            "OpenAI",
            "AWS Bedrock",
            "LangGraph",
            "Stripe",
            "AWS",
          ],
          isExpanded: true,
          resumeText:
            "Designed a vehicle marketplace and dispatch platform with NestJS, Expo and AWS. Implemented offline handovers, invoicing and an AI assistant that submits changes for review.",
          description:
            "I’m building a marketplace and dispatch system for vehicle carriers. It connects a customer’s request to a driver’s inspection, handover and invoice, even when coverage drops at the delivery site.",
          decision:
            "The app checks a signed, trip-specific release code and its expiry locally. It queues the handover with its original time and workspace. A cancellation made elsewhere is invisible until the phone reconnects.",
          details: [
            [
              "Implemented",
              "A NestJS API and MongoDB connect authenticated company workspaces, the marketplace, public web profiles and an Expo mobile app. Trips include inspections, invoices and Stripe payments. Terraform defines the AWS infrastructure.",
            ],
            [
              "AI with review",
              "Mr. K can propose a change to a trip. The user reviews it, the API checks it again before writing, and reversible actions support undo.",
            ],
            [
              "Test accounts only",
              "Native credit purchases through StoreKit and Google Play Billing are scoped to a pilot.",
            ],
            [
              "Planned",
              "Broader availability depends on reconciling refunds and delayed payments across stores.",
            ],
          ],
          evidence:
            "At the time of my architecture write-up, the local suite covered 1,507 API tests, 1,767 mobile tests and 390 end-to-end checks.",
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
              location: "Miami, FL",
              employmentType: "Full-time",
              icon: "code",
              description: `- Built a shared layer for OpenAI, Anthropic and AWS Bedrock with model selection, metering and credits.
- Developed assistants with MCP tools, configurable skills and clinical documentation workflows that let staff review drafts before use.
- Modernize web and mobile workflows, tune application performance and automate regression tests.`,
              skills: [
                "AWS Bedrock",
                "Anthropic",
                "OpenAI",
                "MCP",
                "Nuxt",
                "VueJS",
                "Vite",
                "Docker",
                "Microservices",
                "Scrum",
                "MongoDB",
                "TypeScript",
                "Git",
                "GitLab",
                "Bootstrap",
                "Element UI",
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
              description: `- Developed web applications for Falabella’s SCC platform with product and engineering teams.
- Reduced deployment time by 70% by streamlining the CI/CD pipeline.`,
              skills: [
                "NestJS",
                "ReactJS",
                "Vite",
                "Swagger",
                "Storybook",
                "Docker",
                "Microservices",
                "Scrum",
                "PostgreSQL",
                "GCP",
                "JavaScript",
                "TypeScript",
                "Git",
                "GitLab",
                "TailwindCSS",
                "Redux",
                "CI/CD",
                "GraphQL",
                "Zod",
                "Shadcn",
              ],
              isExpanded: true,
            },
          ],
        },
        {
          id: "can",
          companyName: "Cuban Air Navigation Company",

          positions: [
            {
              id: "3",
              title: "Software Engineer",
              location: "Havana, Cuba",
              employmentPeriod: {
                start: "05.2018",
                end: "10.2023",
              },
              employmentType: "Full-time",
              icon: "code",
              description: `- Built an inventory system for more than 2,000 devices and 50 services.
- Centralized logs from four production applications in Elasticsearch and Kibana and automated HR reporting.`,
              skills: [
                "NestJS",
                "ReactJS",
                "Docker",
                "Microservices",
                "Scrum",
                "MongoDB",
                "MySQL",
                "PostgreSQL",
                "Apache Kafka",
                "Elasticsearch",
                "ExtJS",
                "NodeJS",
                "Express",
                "JavaScript",
                "TypeScript",
                "Git",
                "GitLab",
                "TailwindCSS",
                "Linux",
                "Redux",
                "NextJS",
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
              description: `- Virtualized servers with Proxmox and integrated a digital signature service with Active Directory.`,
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
    socialLinks: {
      id: "social-links",
      name: "Contact",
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
