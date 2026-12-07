const LANGUAGE_NAMES: Record<string, string> = {
  bash: "Bash",
  sh: "Shell",
  shell: "Shell",
  zsh: "Zsh",
  console: "Terminal",
  ts: "TypeScript",
  typescript: "TypeScript",
  tsx: "TSX",
  js: "JavaScript",
  javascript: "JavaScript",
  jsx: "JSX",
  json: "JSON",
  jsonc: "JSON",
  css: "CSS",
  html: "HTML",
  yaml: "YAML",
  yml: "YAML",
  toml: "TOML",
  sql: "SQL",
  rust: "Rust",
  rs: "Rust",
  python: "Python",
  py: "Python",
  go: "Go",
  dockerfile: "Dockerfile",
  docker: "Dockerfile",
  prisma: "Prisma",
  graphql: "GraphQL",
  diff: "Diff",
  md: "Markdown",
  mdx: "MDX",
  plaintext: "Text",
  text: "Text",
  txt: "Text",
};

/** The name a reader expects for a fence's language, e.g. `ts` becomes "TypeScript". */
export function languageName(language?: string) {
  if (!language) return "Text";
  return LANGUAGE_NAMES[language.toLowerCase()] ?? language.toUpperCase();
}

export const SHELL_LANGUAGES = new Set(["bash", "sh", "shell", "zsh", "console"]);
