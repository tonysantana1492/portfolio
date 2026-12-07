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
  status?: "coming-soon";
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

export const PROFILE: IProfile = {
  // BASE
  id: "123456789",
  dateCreated: "2025-09-23",
  dateUpdated: "2026-12-07",
  dateDeleted: "",
  isActive: true,

  // BASICS
  firstName: "Tony",
  lastName: "Santana",
  displayName: "Tony Santana",
  username: "tonysantana1492",
  gender: "male",
  pronouns: "he/him",
  bio: "Senior full-stack engineer building developer tools, document infrastructure, and web and mobile products.",
  flipSentences: [
    "Senior full-stack engineer",
    "I build web apps, APIs, and developer tools",
    "I work across TypeScript, Rust, and WebAssembly",
  ],
  twitterUsername: "@tonysantana1492",
  githubUserName: "tonysantana1492",
  linkedinUserName: "tonysantana1492",
  address: "Miami, USA",
  phoneNumber: "KzEgNzg2IDczNSA3NzQ5", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  email: "dG9ueXNhbnRhbmExNDkyQGdtYWlsLmNvbQ==", // base64 encoded
  website: "https://tonysantana.dev",
  otherWebsites: [],
  jobTitle: "Senior Software Engineer at OfficePuzzle",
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
      content: `I started in network administration in **2016** and moved into software engineering in **2018**. Since then I have worked on retail platforms, healthcare products and my own document engine.

Lately my focus is **bringing AI into real applications**: assistants that work with business data, ask before they act and prepare changes for a person to review; provider layers that switch between OpenAI, Anthropic and AWS Bedrock without touching a feature; and agent workflows built with LangChain, LangGraph, MCP and n8n. I build the whole path, from the NestJS or Next.js backend to the React and React Native screens where people use it.`,
      items: [],
    },
    techStack: {
      id: "tech-stack",
      name: "Tech Stack",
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
      name: "Projects",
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
          description: `Native Rust infrastructure for generating, inspecting, processing and signing PDFs. It turns a typed JSON document or print HTML into paginated documents without a browser. In the published single-CPU benchmark, a 17-page invoice took a median of 53 ms from JSON and 108 ms from HTML, with about 26 MiB of sampled container memory. A synthetic 47-page lease matched Chromium on page count and the benchmark’s text checks.

- **Pagination you can trust.** Repeated table headers, rows that never split, keep-with-next, orphans and widows, fixed headers and footers, Page X of Y.
- **Real typography.** OpenType shaping, right-to-left text, hyphenation by language, balanced line breaking and custom fonts.
- **Charts, barcodes and SVG.** Bar, line, area, pie, donut and scatter charts; QR, PDF417, Data Matrix and Code 128 as vectors.
- **Layout report for AI agents.** Findings with a JSON Pointer and a fix. In a small study using PressJet tools and instructions together, Codex took 45% less time and generated 53% fewer output tokens.
- **PAdES signatures.** B-B to B-LTA, DocMDP certification and offline validation with configured trust roots. The HSM and cloud KMS integrations were tested with SoftHSM and simulated transports.
- **Signing workflows.** Up to 32 signers in sequence or parallel, then a sealed PDF with the evidence of every acceptance.
- **Archive and accessibility.** PDF/A-2b, 3b, 4 and 4f, PDF/UA-1 and UA-2, and Factur-X e-invoices.
- **Runs everywhere.** CLI, HTTP with OpenAPI, MCP server, WebAssembly for React, Vue, Svelte and Preact, SDKs for Python, Go, PHP and Rust, Docker and Helm.
- **Built for production.** Each job in an isolated worker with memory limits and deadlines; identical requests share one render; busy servers answer 503 with Retry-After.`,
        },
        {
          id: "hauler-network",
          title: "Hauler Network",
          period: {
            start: "08.2026",
          },
          link: "/blog/building-hauler-network",
          logo: "/images/projects/hauler-network.webp",
          status: "coming-soon",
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
          description: `One platform that brings together the vehicle carriers of the United States: the companies that move cars, their drivers and the customers who need a car moved. It combines a professional network, company websites, a marketplace for transport requests and the tools to run every trip, on the web and in iOS and Android apps.

- Professional network: people and companies with public profiles, connections and the trucks and trailers they run.
- A website for every company at its own address, showing its services, equipment and delivered transports.
- Customers request a transport and get quotes by text, without installing the app; the request rings on the carrier’s phone.
- Trips from pickup to delivery, with vehicle inspections and handovers that work with no signal, invoices and in-person card payments.
- Large orders of up to 100 cars split into rounds, each with its own truck and driver.
- Mr. K, an AI assistant that reads the business data, answers in text or voice, prepares changes for review and supports undo for reversible actions.
- Web billing with Stripe. The first native credit-pack flow through StoreKit and Google Play Billing was built for a test-account pilot.`,
        },
        {
          id: "tonysantana.dev",
          title: "tonysantana.dev",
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
          description: `A minimal portfolio, component registry, and blog: light and dark themes, vCard, JSON-LD and sitemap, /llms.txt, an installable PWA, and MDX posts with syntax highlighting and RSS.`,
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
              description: `- Development of scalable solutions to streamline provider–caregiver–admin interactions.
- Designed and built modules for calendar management, online support, and mobile applications to optimize operational workflows.
- Collaborated with security teams to ensure HIPAA compliance and system robustness.
- Developed a custom website builder (similar to Webflow) to offer agile, personalized digital services.
- Refactored core codebases, significantly improving app speed and resource efficiency.`,
              skills: [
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
              description: `- Engineered and maintained key web applications within Falabella's SCC ecosystem.
- Worked closely with cross-functional teams to identify and implement process improvements.
- Introduced innovative solutions that enhanced team efficiency and product performance.
- Translated complex requirements into robust technical solutions.
- Reduced deployment time by 70% through CI/CD optimization and process tuning.`,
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
          website: "https://www.can.com",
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
              description: `- Centralized the management and analysis of the logs of 4 production applications using ElasticSearch and Kibana.
- Created a system for strategic objectives management, improving organization and control by 60%.
- Optimized HR workflows with automated statistical reporting.
- Built a system to manage 2000+ devices and 50+ services, improving IT efficiency.
- Refactored legacy code, improving usability and runtime by 10%.`,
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
              description: `- Virtualized servers with Proxmox, accelerating deployments by 80% and reducing hardware costs.
- Implemented a digital signature server integrated with Active Directory, saving 10% in office supplies and increasing procedure speed by 70%.`,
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
