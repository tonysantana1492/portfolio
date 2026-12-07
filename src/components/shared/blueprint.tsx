import { cn } from "@/lib/utils";

/** A full-width band with lines above and below, holding the centered content column. */
export function Row({
  className,
  innerClassName,
  children,
  as: Inner = "div",
  ...props
}: React.ComponentProps<"div"> & {
  innerClassName?: string;
  as?: "div" | "section" | "article" | "figure" | "nav";
}) {
  return (
    <div className={cn("screen-line-after px-2", className)} {...props}>
      <Inner
        className={cn("mx-auto border-edge border-x bg-background md:max-w-3xl", innerClassName)}
      >
        {children}
      </Inner>
    </div>
  );
}

/** The hatched band between sections, with crosshair marks where it meets the column edges. */
export function BandSeparator({ className }: { className?: string }) {
  return (
    <div className={cn("screen-line-after relative h-8 bg-hatch px-2", className)}>
      <div className="relative mx-auto h-8 border-edge border-x md:max-w-3xl">
        <span aria-hidden className="bp-cross -left-[5px]" />
        <span aria-hidden className="bp-cross -right-[5px]" />
      </div>
    </div>
  );
}

/** Section title with its blueprint index number, e.g. "01 Summary". */
export function SectionHeader({
  index,
  title,
  aside,
  id,
  children,
}: {
  index: string;
  title: string;
  aside?: React.ReactNode;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <Row innerClassName="flex items-baseline justify-between gap-3 px-4 py-2" id={id}>
      <span className="flex items-baseline gap-3">
        <span className="font-mono text-brand text-xs">{index}</span>
        <h2 className="font-semibold text-3xl leading-[38px] tracking-[-0.02em]">
          {title}
          {children}
        </h2>
      </span>
      {aside}
    </Row>
  );
}

/** Small mono uppercase label used across the redesign. */
export function Eyebrow({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]",
        className
      )}
      {...props}
    />
  );
}
