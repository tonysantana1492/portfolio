import Image from "next/image";
import Link from "next/link";

import { InvoiceChart } from "./invoice-chart";
import { PROFILE } from "@/content/profile";

function ProductFigure({ isPdf }: { isPdf: boolean }) {
  const shots = isPdf ? ["brief", "invoice"] : ["operations", "marketplace"];
  return (
    <figure className={isPdf ? "product-art documents" : "product-art phones"}>
      {shots.map((name) => (
        <Image
          unoptimized
          key={name}
          alt=""
          src={`/images/projects/${name}.webp`}
          width={isPdf ? 560 : 420}
          height={isPdf ? 791 : 910}
        />
      ))}
      <figcaption className="sr-only">
        {isPdf
          ? "A warehouse pilot brief and an itemized invoice rendered with PressJet."
          : "Sample data in the Hauler Network dispatch dashboard and marketplace load details."}
      </figcaption>
    </figure>
  );
}
export function Projects() {
  return (
    <section id="projects" className="folio-section">
      <h2>Selected work</h2>
      {PROFILE.sections.projects?.items.map((project) => {
        const pdf = project.id === "pressjet";
        return (
          <article id={project.id} className="case" key={project.id}>
            <div className="showcase">
              <ProductFigure isPdf={pdf} />
              <div>
                <p className="kicker">
                  {pdf ? "Systems engineering" : "Product engineering"}
                  {project.status && <> · {project.status}</>}
                </p>
                <h3>{project.title}</h3>
                <p className="project-intro">{project.description}</p>
                <p>{project.decision}</p>
                <div className="text-links">
                  <a href={project.link}>{pdf ? "Explore PressJet ↗" : "Read the case study →"}</a>
                  <Link
                    href={
                      pdf ? "/blog/pressjet-windowed-pagination" : "/blog/offline-vehicle-release"
                    }
                  >
                    {pdf ? "Pagination algorithm" : "Offline handover"} →
                  </Link>
                </div>
              </div>
            </div>
            {pdf ? (
              <InvoiceChart />
            ) : (
              <aside className="test-note">
                <h4>Testing the full trip</h4>
                <p>
                  {project.evidence}{" "}
                  <Link href="/blog/building-hauler-network">Test breakdown →</Link>
                </p>
              </aside>
            )}
            <details className="deep-dive" open={!pdf}>
              <summary>
                {pdf ? "Standards, signing and developer tools" : "Product status and architecture"}
              </summary>
              <dl>
                {project.details?.map(([label, body]) => (
                  <div className="split" key={label}>
                    <dt>{label}</dt>
                    <dd>{body}</dd>
                  </div>
                ))}
              </dl>
              <div className="text-links">
                {pdf ? (
                  <>
                    <Link href="/blog/pressjet-pades-signatures">PAdES signatures →</Link>
                    <Link href="/blog/pressjet-layout-report-for-agents">Agent integration →</Link>
                  </>
                ) : (
                  <>
                    <Link href="/blog/ai-assistant-propose-review-undo">Review and undo →</Link>
                    <Link href="/blog/one-credit-ledger-three-payment-providers">
                      Payments ledger →
                    </Link>
                  </>
                )}
              </div>
            </details>
          </article>
        );
      })}
    </section>
  );
}
