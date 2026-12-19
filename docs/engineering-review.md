# Engineering review

## Architecture

The site is a Next.js App Router application. Profile content, résumé sections,
skill groups and selected projects are defined in `src/content/profile.ts`; article
metadata and content live in `src/content/blog/`. The README is generated from these
sources, rather than maintained independently.

PressJet generates the résumé from `src/lib/resume-print-html.ts`. Its WebAssembly
worker and the server fallback both use the same HTML, fonts and engine configuration.
The public PDF is not stored in Git. The server accepts only a known résumé slug,
not arbitrary user-provided HTML, and does not cache generated documents.

## Quality checks

| Command | Purpose |
| --- | --- |
| `pnpm lint` | Check source code for error-level Biome diagnostics |
| `pnpm typecheck` | Validate TypeScript without emitting files |
| `pnpm test` | Validate content, skill coverage and internal article references |
| `pnpm readme:check` | Detect stale generated content, links and icon assets |
| `pnpm check` | Run all four checks |
| `pnpm build` | Verify the production build and static rendering |
| `pnpm audit --prod` | Inspect known production dependency advisories |

The **Dependency security** workflow reports all production advisories and blocks high or critical findings.

The **Portfolio review** workflow builds the PR candidate and its base independently.
It checks four representative routes in both themes at seven viewport sizes; runs
axe at mobile and desktop widths; exercises article search, theme switching, keyboard
navigation and résumé downloads; compares extracted browser and server PDF text; and
records Lighthouse reports, screenshots, advisories and PDFs as workflow artifacts. The candidate also exercises deferred public activity and real Mermaid and KaTeX rendering.

Live public GitHub and npm data is fetched only as the visitor approaches the open-source section; the initial page retains checked-in project and package descriptions. The same-origin endpoint uses an allowlisted package catalog, timeouts and shared caching. When external services fail, the source links and dated snapshots remain useful.

Automated checks are not a substitute for manual accessibility work, security review,
target-device performance testing or a specific employer's ATS. Lighthouse scores
describe an individual synthetic run, not real-user telemetry. The project's benchmark
claims are documented in the engineering articles and must retain their workload and
measurement context.

## Maintenance

- Use Node.js 24 and pnpm 10. Keep `pnpm-lock.yaml` committed. The dev/build scripts generate two responsive WebP sizes from the canonical portrait; generated images are not committed.
- Keep content changes and regenerated README assets in the same pull request.
- Review dependency advisories before changing overrides; keep patches compatible
  with the original major version. Do not suppress findings just to make the audit green.
- Preserve layout, typography and interaction patterns; use existing UI primitives.
- Add verifiable accomplishments only. Do not publish employer-confidential data,
  unsupported measurements or projects still in development as completed products.
