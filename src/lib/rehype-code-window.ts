import { visit } from "unist-util-visit";
import { languageName } from "@/components/shared/code-languages";
import type { UnistNode, UnistTree } from "@/lib/unist";

/**
 * Plugins around rehype-pretty-code that prepare each fenced block for the macOS code window:
 * `rehypeCodeSource` runs before it, `rehypeCodeWindow` and `rehypeCodeGroup` after it.
 */

/** Lines from this count up get line numbers; shorter snippets read better without them. */
const LINE_NUMBERS_FROM = 4;

function textOf(node?: UnistNode): string {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

function languageOf(code: UnistNode) {
  const classes = code.properties?.className;
  const list = Array.isArray(classes) ? (classes as string[]) : [];
  return list.find((name) => name.startsWith("language-"))?.slice("language-".length);
}

/**
 * Keeps the code as written for the copy button, and takes Mermaid fences out of the highlighter:
 * they render as diagrams, so the `pre` only carries their source.
 */
export function rehypeCodeSource() {
  return (tree: UnistTree) => {
    visit(tree, (node: UnistNode) => {
      if (node.type !== "element" || node.tagName !== "pre") return;
      const code = node.children?.[0];
      if (code?.tagName !== "code") return;

      const raw = textOf(code).replace(/\n$/, "");
      if (languageOf(code) === "mermaid") {
        node.properties = { __mermaid__: raw };
        node.children = [];
        return;
      }
      (node as UnistNode & { __rawString__?: string }).__rawString__ = raw;
    });
  };
}

/**
 * Moves what rehype-pretty-code put around the `pre` (the `title="…"` caption, the raw source)
 * onto the `pre` itself, where the MDX `pre` component reads it, and numbers longer snippets.
 */
export function rehypeCodeWindow() {
  return (tree: UnistTree) => {
    visit(tree, (node: UnistNode) => {
      if (node.type !== "element" || node.tagName !== "figure") return;
      if (!node.properties || !("data-rehype-pretty-code-figure" in node.properties)) return;

      const children = node.children ?? [];
      const pre = children.find((child) => child.tagName === "pre");
      if (!pre?.properties) return;
      const caption = children.find((child) => child.tagName === "figcaption");

      const raw =
        (node as UnistNode & { __rawString__?: string }).__rawString__ ??
        (pre as UnistNode & { __rawString__?: string }).__rawString__ ??
        textOf(pre);
      pre.properties.__rawString__ = raw;
      if (caption) {
        pre.properties.__title__ = textOf(caption).trim();
        node.children = children.filter((child) => child !== caption);
      }

      const code = pre.children?.find((child) => child.tagName === "code");
      const lines = code?.children?.filter((child) => child.tagName === "span").length ?? 0;
      if (code?.properties && lines >= LINE_NUMBERS_FROM) {
        code.properties["data-line-numbers"] = "";
      }
    });
  };
}

/**
 * `<CodeGroup>` holds the same snippet in several languages. Its blocks become the tabs of one
 * window: each `pre` renders bare, and the group receives the tab labels and sources as JSON.
 */
export function rehypeCodeGroup() {
  return (tree: UnistTree) => {
    visit(tree, (node: UnistNode) => {
      if (node.type !== "mdxJsxFlowElement" || node.name !== "CodeGroup") return;

      const tabs: { label: string; language: string; raw: string }[] = [];
      visit(node as UnistTree, (child: UnistNode) => {
        if (child.type !== "element" || child.tagName !== "pre" || !child.properties) return;
        const language = String(child.properties["data-language"] ?? "plaintext");
        const title = child.properties.__title__ as string | undefined;
        tabs.push({
          label: title || languageName(language),
          language,
          raw: String(child.properties.__rawString__ ?? ""),
        });
        child.properties.__grouped__ = true;
      });

      node.attributes = [
        ...(node.attributes ?? []).filter((attribute) => attribute.name !== "tabs"),
        { type: "mdxJsxAttribute", name: "tabs", value: JSON.stringify(tabs) },
      ];
    });
  };
}
