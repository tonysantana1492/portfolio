import { CodeWindow } from "./code-window";
import { getIconForPackageManager } from "./icons";
import type { NpmCommands } from "@/lib/unist";

/** An install command offered for each package manager, as tabs of one code window. */
export function CodeBlockCommand({ __pnpm__, __yarn__, __npm__, __bun__ }: NpmCommands) {
  const commands = Object.entries({ pnpm: __pnpm__, yarn: __yarn__, npm: __npm__, bun: __bun__ });

  return (
    <CodeWindow
      tabs={commands.map(([manager, command]) => ({
        label: manager,
        icon: getIconForPackageManager(manager),
        raw: command ?? "",
      }))}
    >
      {commands.map(([manager, command]) => (
        <pre key={manager}>
          <code data-slot="code-block" data-language="bash">
            <span data-line="">{command}</span>
          </code>
        </pre>
      ))}
    </CodeWindow>
  );
}
