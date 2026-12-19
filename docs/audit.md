# Portfolio audit · December 18, 2026

## What a visitor needs

The opening should identify Tony, his current work and a concrete reason to read further. The previous rotating headline, tool count and contact grid took precedence over the products. The public GitHub profile still led with full-stack development and project management. The repository README linked to the wrong domain. The mobile and desktop manifest images showed an older version of the site.

The revised home page leads with the role, current employer, location, work and résumé. It then moves from the summary to two product decisions, the employment timeline, five engineering areas, technical writing, GitHub, education and contact. The QR code, contact card, search, themes, keyboard navigation and social profiles remain available. The manifest omits the stale gallery pending fresh browser captures.

## Evidence and limits

| Subject | Evidence | Editorial decision |
| --- | --- | --- |
| Career | Employment dates in the original profile and CV | Use 2016 for infrastructure and 2018 for engineering. The standalone CV still said seven years. Dates age consistently. |
| OfficePuzzle | Owner-provided professional scope and existing role | Describe providers, metering, assistants, MCP, configurable skills, reviewed documentation and modernization. Omit tickets, customer details, usage, costs and internal architecture. |
| Falabella | Existing résumé and employment record | Keep the self-reported 70% reduction for the CI/CD process in that role. The source gives no timings, so it stays out of the homepage headline. |
| Cuban Air Navigation Company | Existing role descriptions | Retain inventory and log scope. Omit loosely defined efficiency and savings percentages. |
| PressJet | [Architecture](https://github.com/tonysantana1492/pressjet/blob/main/docs/architecture.md), [standards](https://github.com/tonysantana1492/pressjet/blob/main/docs/standards.md), [results](https://github.com/tonysantana1492/pressjet/blob/main/docs/performance.md), [data](https://github.com/tonysantana1492/pressjet/blob/main/bench/results/competitors-2026-12-18.csv) | Compare four entries from the December 18 warm HTTP invoice study. Show sampling, input differences, hardware and limits. The résumé uses the separately pinned WASM package. Older articles document their original runs. |
| Hauler Network | Local API, Expo project, web and infrastructure sources. [Architecture snapshot](https://www.tonysantana.dev/blog/building-hauler-network), [offline release](https://www.tonysantana.dev/blog/offline-vehicle-release) and [billing](https://www.tonysantana.dev/blog/one-credit-ledger-three-payment-providers) | Keep the product in development. Distinguish implemented features, a test-account billing pilot and future rollout. Attribute the test counts to the published snapshot. |
| Other work | [Lets0 migration](https://www.tonysantana.dev/blog/lets0-next-to-tanstack), public profile and repositories | Use Lets0 as an architecture article. Living Miami and Let’s Go Viral lack a sufficiently verified public release and project scope for a featured case here. Older libraries such as tsscmp-js remain discoverable through GitHub. |

The PressJet brief and invoice are exported product examples. The Hauler Network screens come from the web app’s product tour with sample data. The portrait is the existing site asset.

## Architecture and discovery

The Next.js App Router, strict TypeScript, Tailwind, MDX and PressJet pipeline remain. The project and employment data drive the site, machine-readable pages and résumé. The previous copy of the MDX résumé diverged from the HTML and PDF. Its public URL now resolves to the generated Markdown route. Page titles, person metadata and the search target use real routes. The duplicate robots file was removed.

All 23 original article bodies and slugs were retained. The six areas describe the main engineering question in each piece. Pagination, safe assistant actions, offline delivery and the Lets0 migration lead the home selection. The index keeps chronological order and search, with shareable topic filters. Publication dates distinguish historical measurements from current results.

The earlier navigation shipped entire MDX posts as search data. The updated list sends metadata, and adjacent article shortcuts receive only slugs. The portrait and article lead have explicit dimensions, product figures are compressed WebP, and the PDF engine loads on demand.

## Review checklist

Check light and dark themes at phone and desktop widths. Tab through the skip link, navigation, search, metric selector, disclosures, résumé and contact controls. Confirm that the site still exposes meaningful links if the contribution service is unavailable. Compare the worker and fallback PDF by extracted text. Recheck article routes, Markdown, RSS, sitemap, print and the PDF API after content changes.

## Local verification

The production Webpack build passed with strict TypeScript. Biome reported no errors or warnings. The route checks covered 26 HTML pages and 23 Markdown article endpoints. Five filter cases and both chart states were exercised in component tests.

The compiled PressJet worker ran against the local WASM binary and font files. Its one-page, tagged US Letter output had no image objects and matched the fallback PDF in text extraction. This checks reading order and content. No external applicant tracking system was tested.

The generated home HTML measured 12,462 bytes using Node gzip. This measures the HTML shell only. JavaScript, streamed content, images, fonts and interaction timing require separate measurement. Desktop and mobile views were inspected from static output in light and dark themes with an offline renderer. Browser policy blocked file navigation and the local server could not bind a port in the session. Browser interaction, device testing and Lighthouse scores remain unverified.
