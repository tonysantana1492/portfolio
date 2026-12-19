# Tony Santana

**Senior Software Engineer & Product Builder** · Miami, Florida

I build AI tools for clinical teams, software for vehicle carriers and a PDF engine in Rust. This repository powers [tonysantana.dev](https://www.tonysantana.dev), including [technical writing](https://www.tonysantana.dev/blog) and my [résumé](https://www.tonysantana.dev/resume/tony-santana).

## Selected work

- [PressJet](https://pressjet.dev) turns JSON or print HTML into PDFs without Chromium. Explore [pagination](https://www.tonysantana.dev/blog/pressjet-windowed-pagination), [layout feedback for agents](https://www.tonysantana.dev/blog/pressjet-layout-report-for-agents) and the [benchmark workloads and raw results](https://github.com/tonysantana1492/pressjet/blob/main/docs/performance.md).
- [Hauler Network](https://www.tonysantana.dev/blog/building-hauler-network) is a vehicle transport platform in development. The case study covers [offline delivery](https://www.tonysantana.dev/blog/offline-vehicle-release), [reviewing assistant actions](https://www.tonysantana.dev/blog/ai-assistant-propose-review-undo) and [payments](https://www.tonysantana.dev/blog/one-credit-ledger-three-payment-providers).

## Local development

Use Node.js 22 or 24 and pnpm. From the checkout root run the following commands.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Set `APP_URL` to override the canonical origin. The contribution calendar is optional and falls back to the GitHub profile. IBM Plex web fonts and the résumé renderer are served locally.

## Content and validation

- Edit roles, education, contacts and projects in `src/content/profile.ts`. The focus areas are in `src/content/expertise.ts`. Update the date, measurements and evidence links together in `src/content/pressjet.ts`.
- Keep the filenames in `src/content/blog` stable. They generate article routes, RSS, sitemap entries and Markdown URLs. Put the primary topic in the MDX front matter.
- `src/lib/resume.ts` defines the single-column reading order. WebAssembly runs on request in a worker. The PDF fallback is generated from the same print HTML. The site does not send the résumé to a third-party PDF service.
- After profile edits, run the checks below and inspect the saved PDF. Verify headings, dates, text extraction and page breaks. Keep the result with the source changes.

```sh
pnpm exec tsc --noEmit
pnpm exec biome check .
pnpm build
pnpm resume:pdf
pnpm verify:portfolio
pnpm start
```

The built print endpoint is the default input for `pnpm resume:pdf`. An HTML path can also be supplied as an argument. Use [the audit](docs/audit.md) for the evidence review and [the separate proposal](docs/github-profile.md) for the personal GitHub profile.
