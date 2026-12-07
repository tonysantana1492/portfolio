import { CodeTabs } from "./code-tabs";
import { getIconForLanguageExtension, Icons } from "./icons";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeExternalLinks from "rehype-external-links";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { CodeBlockCommand } from "@/components/shared/code-block-command";
import { CodeCollapsibleWrapper } from "@/components/shared/code-collapsible-wrapper";
import { languageName, SHELL_LANGUAGES } from "@/components/shared/code-languages";
import { type CodeTab, CodeWindow } from "@/components/shared/code-window";
import { ComponentPreview } from "@/components/shared/component-preview";
import { ComponentSource } from "@/components/shared/component-source";
import { FramedImage, YouTubeEmbed } from "@/components/shared/embed";
import Mermaid from "@/components/shared/mermaid";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Heading } from "@/components/ui/typography";
import { UTM_PARAMS } from "@/config/site.config";
import { rehypeAddQueryParams } from "@/lib/rehype-add-query-params";
import { rehypeCodeGroup, rehypeCodeSource, rehypeCodeWindow } from "@/lib/rehype-code-window";
import { rehypeNpmCommand } from "@/lib/rehype-npm-command";
import { remarkCodeImport } from "@/lib/remark-code-import";
import type { NpmCommands } from "@/lib/unist";
import { cn } from "@/lib/utils";

function languageIcon(language?: string) {
  if (!language) return <Icons.FileIcon />;
  if (SHELL_LANGUAGES.has(language)) return <Icons.TerminalSquareIcon />;
  return getIconForLanguageExtension(language);
}

/** The window's tab for one fence: its file name when it has a `title`, else its language. */
function codeTab(language: string | undefined, title: string | undefined, raw: string): CodeTab {
  return {
    label: title || languageName(language),
    language: languageName(language),
    icon: languageIcon(language),
    raw,
  };
}

export const components: MDXRemoteProps["components"] = {
  h1: (props: React.ComponentProps<"h1">) => <Heading as="h1" {...props} />,
  h2: (props: React.ComponentProps<"h2">) => <Heading as="h2" {...props} />,
  h3: (props: React.ComponentProps<"h3">) => <Heading as="h3" {...props} />,
  h4: (props: React.ComponentProps<"h4">) => <Heading as="h4" {...props} />,
  h5: (props: React.ComponentProps<"h5">) => <Heading as="h5" {...props} />,
  h6: (props: React.ComponentProps<"h6">) => <Heading as="h6" {...props} />,
  table: Table,
  thead: TableHeader,
  tbody: TableBody,
  tr: TableRow,
  th: TableHead,
  td: TableCell,
  figure({ className, ...props }: React.ComponentProps<"figure">) {
    const isCode = "data-rehype-pretty-code-figure" in props;
    return <figure className={cn(isCode && "not-prose m-0", className)} {...props} />;
  },
  pre({
    __withMeta__,
    __rawString__,
    __title__,
    __grouped__,
    __mermaid__,

    __pnpm__,
    __yarn__,
    __npm__,
    __bun__,

    ...props
  }: React.ComponentProps<"pre"> & {
    __withMeta__?: boolean;
    __rawString__?: string;
    __title__?: string;
    __grouped__?: boolean;
    __mermaid__?: string;
  } & NpmCommands) {
    if (__mermaid__) return <Mermaid chart={__mermaid__} className="w-full" />;

    if (__pnpm__ && __yarn__ && __npm__ && __bun__) {
      return (
        <CodeBlockCommand
          __pnpm__={__pnpm__}
          __yarn__={__yarn__}
          __npm__={__npm__}
          __bun__={__bun__}
        />
      );
    }

    const language = (props as { "data-language"?: string })["data-language"];
    // Only highlighted fences become windows; inside a <CodeGroup> the group draws the window.
    if (language === undefined || __grouped__) return <pre {...props} />;

    return (
      <CodeWindow tabs={[codeTab(language, __title__, __rawString__ ?? "")]}>
        <pre {...props} />
      </CodeWindow>
    );
  },
  /** One snippet in several languages, shown as tabs of a single code window. */
  CodeGroup: ({ tabs, children }: { tabs?: string; children: React.ReactNode }) => {
    const parsed = JSON.parse(tabs ?? "[]") as { label: string; language: string; raw: string }[];
    return (
      <CodeWindow
        tabs={parsed.map(({ label, language, raw }) => ({
          ...codeTab(language, label, raw),
          label,
        }))}
      >
        {children}
      </CodeWindow>
    );
  },
  code: Code,
  ComponentPreview,
  ComponentSource,
  CodeCollapsibleWrapper,
  CodeTabs,
  Steps: (props) => (
    <div
      className="prose-h3:text-wrap prose-h3:text-lg md:ml-3.5 md:border-l md:pl-7.5"
      {...props}
    />
  ),
  Step: ({ className, ...props }: React.ComponentProps<"h3">) => (
    <h3 className={cn("step", className)} {...props} />
  ),
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TabsListInstallType: () => (
    <TabsList>
      <TabsTrigger className="pr-2.5 pl-2" value="cli">
        <Icons.shadcn />
        shadcn CLI
      </TabsTrigger>

      <TabsTrigger className="px-2.5" value="manual">
        Manual
      </TabsTrigger>
    </TabsList>
  ),
  YouTubeEmbed,
  FramedImage,
  Right: ({ className, ...props }: React.ComponentProps<"span">) => (
    <span className={cn("float-right text-muted-foreground text-sm", className)} {...props} />
  ),
  Center: ({ className, ...props }: React.ComponentProps<"div">) => (
    <div className={cn("text-balance text-center", className)} {...props} />
  ),
};

const options: MDXRemoteProps["options"] = {
  mdxOptions: {
    remarkPlugins: [remarkGfm, remarkCodeImport],
    rehypePlugins: [
      [rehypeExternalLinks, { target: "_blank", rel: "nofollow noopener noreferrer" }],
      rehypeSlug,
      rehypeCodeSource,
      [
        rehypePrettyCode,
        {
          theme: { dark: "catppuccin-mocha", light: "catppuccin-latte" },
          keepBackground: false,
          defaultLang: { block: "plaintext" },
        },
      ],
      rehypeCodeWindow,
      rehypeCodeGroup,
      rehypeNpmCommand,
      [rehypeAddQueryParams, UTM_PARAMS],
    ],
  },
};

/**
 * Compiles and highlights a post once per source: Shiki reads the clock while it highlights, which
 * a prerender may not do uncached, and the result only changes when the post does.
 */
export async function MDX({ code }: { code: string }) {
  "use cache";
  return <MDXRemote source={code} components={components} options={options} />;
}
