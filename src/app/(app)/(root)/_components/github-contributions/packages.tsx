import { PackageActivity } from "./deferred";
import { Row } from "@/components/shared/blueprint";
import { OPEN_SOURCE_PACKAGES } from "@/content/profile";

export function Packages() {
  return (
    <>
      {OPEN_SOURCE_PACKAGES.map((pkg) => (
        <Row key={pkg.name} innerClassName="px-4 py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-semibold">
              <a
                className="hover:underline"
                href={pkg.name === "tsscmp-js" ? pkg.website : pkg.repository}
              >
                {pkg.title} ↗
              </a>
            </h3>
            <a
              className="py-1 font-mono text-brand text-xs underline underline-offset-4"
              href={pkg.npm}
            >
              npm package ↗
            </a>
          </div>
          <p className="my-2 max-w-prose text-sm leading-6">{pkg.description}</p>
          <p className="font-mono text-muted-foreground text-xs">
            {pkg.license} · Source snapshot v{pkg.version} · {pkg.date}
          </p>
          <PackageActivity name={pkg.name} />
        </Row>
      ))}
    </>
  );
}
