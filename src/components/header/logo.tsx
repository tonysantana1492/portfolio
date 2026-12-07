import { PROFILE } from "@/content/profile";

const BAR =
  "M18 21.5A1.5 1.5 0 0 1 19.5 20H80.5A1.5 1.5 0 0 1 82 21.5V32.5A1.5 1.5 0 0 1 80.5 34H19.5A1.5 1.5 0 0 1 18 32.5Z";
const RIBBON = "M43 34H57V84L50 77L43 84Z";
const FOLD = "M43 34H57L43 44Z";

/**
 * The Blueprint ribbon mark: a geometric bar with the stem folding down from it as a ribbon.
 * The bar follows the text color; the ribbon uses the brand color.
 */
export function Logo({
  title = PROFILE.displayName,
  ...props
}: React.ComponentProps<"svg"> & { title?: string }) {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>{title}</title>
      <path d={BAR} fill="currentColor" />
      <path d={RIBBON} fill="var(--color-brand)" />
      <path d={FOLD} fill="#000000" fillOpacity={0.38} />
    </svg>
  );
}

/** The `</>` code mark shown beside "tonysantana.dev" in the header; the slash uses the brand color. */
export function CodeMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      fill="none"
      strokeWidth={10}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M32 28L12 50L32 72" stroke="currentColor" />
      <path d="M68 28L88 50L68 72" stroke="currentColor" />
      <path d="M58 20L42 80" stroke="var(--color-brand)" />
    </svg>
  );
}

/**
 * The mark drawn on its construction grid with dimension marks.
 * `withName` continues the stem into "ony Santana", as in the footer.
 */
export function LogoConstruction({
  withName = false,
  ...props
}: React.ComponentProps<"svg"> & { withName?: boolean }) {
  const right = withName ? 245 : 110;

  return (
    <svg
      viewBox={withName ? "-10 -10 255 120" : "-10 -10 120 120"}
      role={withName ? "img" : undefined}
      aria-label={
        withName ? "Tony Santana: the Blueprint ribbon mark with its construction lines" : undefined
      }
      aria-hidden={withName ? undefined : true}
      {...props}
    >
      <g className="stroke-foreground" strokeOpacity={0.14} strokeWidth={0.4}>
        <path
          d={`M-10 20H${right}M-10 34H${right}M-10 84H${right}M18 -10V110M43 -10V110M57 -10V110M82 -10V110`}
        />
      </g>
      {withName && (
        <>
          <text
            x="88"
            y="84"
            className="fill-foreground font-sans"
            fontSize="24"
            fontWeight="600"
            letterSpacing="-0.4"
          >
            ony Santana
          </text>
          <text
            x="88"
            y="96"
            className="fill-muted-foreground font-mono"
            fontSize="4.6"
            letterSpacing="0.8"
          >
            MARK · BLUEPRINT RIBBON · 100 × 100
          </text>
        </>
      )}
      <rect x="18" y="20" width="64" height="14" rx="1.5" className="fill-foreground" />
      <path d={RIBBON} className="fill-brand" />
      <path d={FOLD} fill="#000000" fillOpacity={0.38} />
      <g className="stroke-brand" strokeWidth={0.5} fill="none">
        <path d="M18 12V16M82 12V16M18 14H82" />
        <path d="M90 20H94M90 34H94M92 20V34" />
        {withName && <path d="M43 92V96M57 92V96M43 94H57" />}
      </g>
      <g className="fill-muted-foreground font-mono" fontSize="5.5">
        <text x="50" y="10" textAnchor="middle">
          64
        </text>
        <text x="96" y="29">
          14
        </text>
        {withName && (
          <text x="50" y="103" textAnchor="middle">
            14
          </text>
        )}
      </g>
    </svg>
  );
}

export function getLogoSVG(color: string) {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="${BAR}" fill="${color}"/>
  <path d="${RIBBON}" fill="#38bdf8"/>
  <path d="${FOLD}" fill="#000000" fill-opacity="0.38"/>
</svg>`;
}
