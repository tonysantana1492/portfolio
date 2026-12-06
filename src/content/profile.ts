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
  theme?: boolean; // If `true`, the icon changes based on dark and light mode
  showAsText?: boolean; // Use a text badge when there is no matching icon
  // Icon paths:
  // - Default: ./public/tech-stack-icons/[key].svg
  // - Dark mode (if `theme: true`): ./public/tech-stack-icons/[key]-dark.svg
  // - Light mode (if `theme: true`): ./public/tech-stack-icons/[key]-light.svg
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

export const PROFILE: IProfile = {
  // BASE
  id: "123456789",
  dateCreated: "2025-09-23",
  dateUpdated: "2026-12-05",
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
      content: `I am a senior full-stack software engineer and project manager. I build APIs, browser and mobile experiences, and the infrastructure behind them. I work across TypeScript, React, Next.js, NestJS, and PostgreSQL, with Rust and WebAssembly for document processing.

Most recently I built [PressJet](https://pressjet.dev/), a self-hosted PDF engine, and worked on a tool-using assistant and cross-platform billing for Hauler Network. I write about [how I built those systems](/blog), including the boundaries that keep them predictable when a document grows, a user reviews an action, or a payment arrives twice.`,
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
          categories: ["Language"],
        },
        {
          key: "js",
          title: "JavaScript",
          href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
          categories: ["Language"],
        },
        {
          key: "python",
          title: "Python",
          href: "https://www.python.org/",
          categories: ["Language"],
        },
        {
          key: "nodejs",
          title: "Node.js",
          href: "https://nodejs.org/",
          categories: ["Runtime Environment"],
        },
        {
          key: "bun",
          title: "Bun",
          href: "https://bun.sh/",
          categories: ["Runtime Environment"],
        },
        {
          key: "react",
          title: "React",
          href: "https://react.dev/",
          categories: ["Library", "UI Library"],
        },
        {
          key: "nextjs2",
          title: "Next.js",
          href: "https://nextjs.org/",
          categories: ["Framework"],
          theme: true,
        },
        {
          key: "tailwindcss",
          title: "Tailwind CSS",
          href: "https://tailwindcss.com/",
          categories: ["Framework"],
        },
        {
          key: "shadcn-ui",
          title: "shadcn/ui",
          href: "https://ui.shadcn.com/",
          categories: ["Library", "Component Library"],
          theme: true,
        },
        {
          key: "radixui",
          title: "Radix UI",
          href: "https://www.radix-ui.com/",
          categories: ["Library", "Component Library"],
          theme: true,
        },
        {
          key: "motion",
          title: "Motion",
          href: "https://motion.dev/",
          categories: ["Library", "Animation"],
        },
        {
          key: "mobx-state-tree",
          title: "MobX-State-Tree",
          href: "https://mobx-state-tree.js.org/",
          categories: ["State Management"],
        },
        {
          key: "redux",
          title: "Redux",
          href: "https://redux.js.org/",
          categories: ["State Management"],
        },
        {
          key: "react-router",
          title: "React Router",
          href: "https://reactrouter.com/",
          categories: ["Library", "Navigation"],
          theme: true,
        },
        {
          key: "git",
          title: "Git",
          href: "https://git-scm.com/",
          categories: ["Version Control"],
        },
        {
          key: "docker",
          title: "Docker",
          href: "https://www.docker.com/",
          categories: ["Containerization"],
        },
        {
          key: "mysql",
          title: "MySQL",
          href: "https://www.mysql.com/",
          categories: ["Database"],
        },
        {
          key: "mongodb",
          title: "MongoDB",
          href: "https://www.mongodb.com/",
          categories: ["Database"],
        },
        {
          key: "redis",
          title: "Redis",
          href: "https://redis.io/",
          categories: ["Database"],
        },
        {
          key: "figma",
          title: "Figma",
          href: "https://www.figma.com/",
          categories: ["Tools", "Design"],
        },
        {
          key: "chatgpt",
          title: "ChatGPT",
          href: "https://chatgpt.com/",
          categories: ["Tools", "AI"],
          theme: true,
        },
        {
          key: "rust",
          title: "Rust",
          href: "https://www.rust-lang.org/",
          categories: ["Language", "Systems"],
          showAsText: true,
        },
        {
          key: "webassembly",
          title: "WebAssembly",
          href: "https://webassembly.org/",
          categories: ["Runtime Environment"],
          showAsText: true,
        },
        {
          key: "nestjs",
          title: "NestJS",
          href: "https://nestjs.com/",
          categories: ["Framework", "Backend"],
          showAsText: true,
        },
        {
          key: "react-native",
          title: "React Native",
          href: "https://reactnative.dev/",
          categories: ["Framework", "Mobile"],
          showAsText: true,
        },
        {
          key: "expo",
          title: "Expo",
          href: "https://expo.dev/",
          categories: ["Framework", "Mobile"],
          showAsText: true,
        },
        {
          key: "mcp",
          title: "Model Context Protocol",
          href: "https://modelcontextprotocol.io/",
          categories: ["AI", "Protocol"],
          showAsText: true,
        },
        {
          key: "openai-responses",
          title: "OpenAI Responses API",
          href: "https://platform.openai.com/docs/api-reference/responses",
          categories: ["AI", "API"],
          showAsText: true,
        },
        {
          key: "stripe",
          title: "Stripe",
          href: "https://stripe.com/",
          categories: ["Billing"],
          showAsText: true,
        },
        {
          key: "storekit",
          title: "StoreKit",
          href: "https://developer.apple.com/storekit/",
          categories: ["Billing", "Mobile"],
          showAsText: true,
        },
        {
          key: "google-play-billing",
          title: "Google Play Billing",
          href: "https://developer.android.com/google/play/billing",
          categories: ["Billing", "Mobile"],
          showAsText: true,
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
          skills: ["Rust", "WebAssembly", "PDF", "Docker", "MCP", "PAdES"],
          isExpanded: true,
          description: `I built a self-hosted PDF engine that turns structured JSON and print-ready HTML into paginated documents. The native engine runs as a CLI or HTTP service, and the WebAssembly SDK renders in the browser or at the edge.

- Added layout diagnostics that point an AI agent to the part of the document it needs to fix.
- Built a signing pilot that collects electronic acceptances and seals the finished PDF.
- Published reproducible performance and output checks with sample documents.

[Try the playground](https://pressjet.dev/playground/) · [Read the engineering write-up](/blog/building-a-native-pdf-engine) · [Source on GitHub](https://github.com/tonysantana1492/pressjet)`,
        },
        {
          id: "hauler-network",
          title: "Hauler Network",
          period: {
            start: "08.2026",
          },
          link: "/blog/building-an-ai-agent-into-a-product",
          skills: [
            "TypeScript",
            "NestJS",
            "Expo",
            "OpenAI Responses API",
            "Stripe",
            "StoreKit",
            "Google Play Billing",
          ],
          isExpanded: true,
          description: `I worked on a logistics application across its NestJS backend and Expo mobile app.

- Built a tool-using assistant that can work with authorized product data and prepare changes for a person to review.
- Built reusable components for credit purchases through Apple's App Store and Google Play alongside Stripe on the web. The backend verifies purchases before granting credits and handles repeated confirmations without granting the same purchase twice.

[AI agent write-up](/blog/building-an-ai-agent-into-a-product) · [Billing write-up](/blog/one-credit-ledger-three-payment-providers)`,
        },
        {
          id: "tonysantana.dev",
          title: "tonysantana.dev",
          period: {
            start: "01.2025",
          },
          link: "https://github.com/tonysantana1492/portfolio",
          skills: [
            "Open Source",
            "Next.js 16",
            "Tailwind CSS v4",
            "Radix UI",
            "Motion",
            "shadcn/ui",
            "Component Registry",
            "Vercel",
          ],
          isExpanded: true,
          description: `A minimal portfolio, component registry, and blog.
- Clean & modern design
- Light & Dark theme support
- vCard integration
- SEO optimization: [JSON-LD schema](https://json-ld.org), sitemap, robots
- AI-friendly [/llms.txt](https://llmstxt.org)
- Spam-protected email
- Installable PWA

Blog Features:
- MDX & Markdown support
- Syntax Highlighting for better readability
- RSS Feed for easy content distribution
- Dynamic OG Images for rich previews`,
          logo: "/images/logo.svg",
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
          companyLogo: "https://s3.amazonaws.com/cdn.officepuzzle.com/images/opzle-logo.png",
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
              description: `- Virtualized servers with PROMOX, accelerating deployments by 80% and reducing hardware costs.
- Implemented a digital signature server integrated with Active Directory, saving 10% in office supplies and increasing procedure speed by 70%.`,
              skills: ["PROMOX", "Virtualization", "Active Directory", "Linux", "Networking"],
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
      ],
    },
  },
};
