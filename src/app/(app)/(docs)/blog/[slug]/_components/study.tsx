import { studies } from "@/content/studies";

export function Study({ slug }: { slug: string }) {
  const study = studies[slug];
  if (!study) return null;
  return (
    <section className="mb-8 border-edge border-y py-5 text-sm leading-6">
      <h2 className="font-mono text-brand text-xs uppercase tracking-wider">{study.name}</h2>
      <p className="mt-3 font-medium text-lg">{study.problem}</p>
      <ol aria-label="Processing stages" className="my-4 grid gap-px bg-edge sm:grid-cols-4">
        {study.steps.map((step, i) => (
          <li className="flex gap-3 bg-surface p-3 sm:block" key={step}>
            <span aria-hidden className="block font-mono text-brand text-xs">
              0{i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <p>{study.choice}</p>
      <p className="mt-2">{study.result}</p>
      {slug === "building-a-native-pdf-engine" && <LeaseComparison />}
      <details className="mt-3">
        <summary className="cursor-pointer py-1 font-medium text-brand">What I’d test next</summary>
        {study.next}
      </details>
    </section>
  );
}
function LeaseComparison() {
  return (
    <>
      <figure className="mt-5 border-brand border-l-2 pl-4">
        <figcaption className="font-medium">
          47-page HTML lease · median sampled peak memory
        </figcaption>
        {(
          [
            ["Gotenberg", 569.2],
            ["PressJet", 22.4],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="mt-2">
            <div className="flex justify-between gap-2">
              <span>{label}</span>
              <span className="font-mono tabular-nums">{value} MiB</span>
            </div>
            <div aria-hidden className="h-2 bg-muted">
              <div
                className={label === "PressJet" ? "h-full bg-brand" : "h-full bg-muted-foreground"}
                style={{ width: `${(value / 569.2) * 100}%` }}
              />
            </div>
          </div>
        ))}
        <p className="mt-3 text-muted-foreground text-xs leading-5">
          Seven warm HTTP requests per engine on one logical i7-1265U CPU · Nov 29, 2026. This
          measures server memory for one synthetic lease.{" "}
          <a
            className="underline"
            href="https://github.com/tonysantana1492/pressjet/tree/1dbd31c4bcb36afeb9de235e933d05df6684a7b0/bench/leases"
          >
            Fixture &amp; build snapshot
          </a>
        </p>
      </figure>
      <div className="mt-4 flex flex-wrap gap-x-5 text-brand underline underline-offset-4 [&_a]:py-1">
        <a href="https://pressjet.dev/playground/">Edit a document ↗</a>
        <a href="https://github.com/tonysantana1492/pressjet/blob/main/web/assets/showcase/report.pdf">
          Report PDF ↗
        </a>
        <a href="https://github.com/tonysantana1492/pressjet/blob/main/web/assets/showcase/contract-signed.pdf">
          Signed contract ↗
        </a>
        <a href="/blog/pressjet-pades-signatures">Signing walkthrough →</a>
      </div>
    </>
  );
}
