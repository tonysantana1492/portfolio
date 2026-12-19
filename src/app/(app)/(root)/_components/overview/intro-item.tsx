import type { LucideProps } from "lucide-react";

export function IntroItem({
  icon: Icon,
  content,
  href,
}: {
  icon: React.ComponentType<LucideProps>;
  content: React.ReactNode;
  href?: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5 font-mono text-sm shadow-[1px_0_0,0_1px_0] shadow-edge">
      <div
        className="flex size-7.5 shrink-0 items-center justify-center rounded-[9px] bg-[color-mix(in_oklab,var(--color-brand)_14%,var(--color-muted))]"
        aria-hidden
      >
        <Icon className="pointer-events-none size-4 text-brand" />
      </div>

      <p className="text-balance">
        {href ? (
          <a
            className="underline-offset-4 hover:underline"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content}
          </a>
        ) : (
          content
        )}
      </p>
    </div>
  );
}
