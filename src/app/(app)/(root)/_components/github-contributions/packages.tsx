import { Suspense } from "react";

import { Row } from "@/components/shared/blueprint";

const packages = [
  {
    name: "sonner-ssr",
    title: "Sonner SSR",
    description:
      "I packaged toast notifications for Next.js so a server-side action can give feedback in the browser.",
    version: "1.0.3",
    date: "2025-02-10",
  },
  {
    name: "tsscmp-js",
    title: "tsscmp-js",
    description:
      "I packaged double-HMAC string comparison for JavaScript applications. The repository documents the API.",
    version: "1.0.2",
    date: "2024-03-23",
  },
];

async function read(url: string) {
  try {
    const response = await fetch(url, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(2500),
    });
    if (response.ok) return await response.json();
  } catch {
    // Stats are optional. Package documentation and the dated source snapshot remain available.
  }
  return null;
}

async function Activity({ name }: { name: string }) {
  const endpoint = `https://api.github.com/repos/tonysantana1492/${name}`;
  const [repo, npm, contributors, release] = await Promise.all([
    read(endpoint),
    read(`https://api.npmjs.org/downloads/point/last-month/${name}`),
    read(`${endpoint}/contributors?per_page=100`),
    read(`${endpoint}/releases/latest`),
  ]);
  const metrics = [
    typeof repo?.language === "string" && repo.language,
    typeof release?.tag_name === "string" && `Latest release ${release.tag_name}`,
    typeof repo?.pushed_at === "string" && `Last push ${repo.pushed_at.slice(0, 10)}`,
    Number.isSafeInteger(npm?.downloads) &&
      npm.downloads.toLocaleString("en-US") +
        " npm downloads (" +
        npm.start +
        " – " +
        npm.end +
        ")",
    Array.isArray(contributors) &&
      contributors.length > 0 &&
      contributors.length +
        (contributors.length === 100 ? "+" : "") +
        " contributor" +
        (contributors.length === 1 ? "" : "s"),
    Number.isSafeInteger(repo?.stargazers_count) && `${repo.stargazers_count} stars`,
  ].filter(Boolean);
  return metrics.length ? (
    <p className="mt-1 font-mono text-muted-foreground text-xs leading-5">{metrics.join(" · ")}</p>
  ) : null;
}

export function Packages() {
  return (
    <>
      {packages.map((pkg) => (
        <Row key={pkg.name} innerClassName="px-4 py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-semibold">
              <a
                className="hover:underline"
                href={`https://github.com/tonysantana1492/${pkg.name}`}
              >
                {pkg.title} ↗
              </a>
            </h3>
            <a
              className="py-1 font-mono text-brand text-xs underline underline-offset-4"
              href={`https://www.npmjs.com/package/${pkg.name}`}
            >
              npm package ↗
            </a>
          </div>
          <p className="my-2 max-w-prose text-sm leading-6">{pkg.description}</p>
          <p className="font-mono text-muted-foreground text-xs">
            MIT · Source snapshot v{pkg.version} · {pkg.date}
          </p>
          <Suspense fallback={null}>
            <Activity name={pkg.name} />
          </Suspense>
        </Row>
      ))}
    </>
  );
}
