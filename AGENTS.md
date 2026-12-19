# Agent guidelines for tonysantana.dev

## Project and content

This is Tony Santana's developer portfolio, engineering blog and résumé, built with
Next.js App Router, TypeScript, Tailwind CSS v4, React and pnpm. The site deploys to
Vercel. Respect its existing visual identity, including both themes and responsive
layouts; do not redesign it when changing content.

- `src/content/profile.ts`: canonical biography, experience, skills, contacts, education and project status.
- `src/content/pressjet.ts`: PressJet case study and documented measurements.
- `src/content/blog/*.mdx`: article bodies and metadata; `src/content/studies.ts`: case-study relationships.
- `src/app/(app)/(root)/`: homepage and its existing sections.
- `src/app/(app)/(docs)/`: article and résumé pages.
- `src/app/(llms)/`: machine-readable Markdown endpoints.
- `src/lib/resume-print-html.ts`, `src/lib/resume-engine.ts` and `src/app/api/export/pdf/route.ts`: shared PressJet résumé generation.
- `src/components/`, `src/styles/`, `src/theme/`: existing reusable UI and styling.
- `src/config/site.config.ts`: canonical site URL and metadata.
- `public/images/`: checked-in website and README assets.

Keep the README, portfolio and résumé synchronized through the shared content.
Use only supported accomplishments and measurements; retain benchmark conditions
and distinguish in-development projects from released products. Keep skills in
`groupSkills`; do not duplicate the taxonomy. Do not commit generated PDFs or
secrets. Base64-encoded contact information is public data, not encryption.

## Development

Use Node.js 24 and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev                      # http://localhost:3000
pnpm check                    # lint, types, content tests, README check
pnpm build
pnpm start
```

No private credentials are required. `APP_URL` optionally overrides the canonical
site URL and `ADS_TXT` configures the optional ads.txt route. Do not expose tokens
to the client. The external GitHub contributions graph is nonessential; keep its
failure and timeout handling.

## Guidelines

- Use strict TypeScript, clear names, kebab-case filenames, and PascalCase components.
- Follow existing primitives, color tokens, typography and responsive patterns.
- No emojis in code, comments or commit messages. Use concise comments explaining
  non-obvious behavior.
- Ensure keyboard access, accessible names, readable contrast and reduced-motion support.
- Prefer server components; load heavy client features on demand.
- Add tests for new behavior, and run the quality checks on the candidate.
- Do not write generated README or icons by hand. Run `pnpm readme:sync` and commit the output.
- Keep the lockfile in sync, review audit findings and do not hide vulnerabilities.

See [README maintenance](docs/readme-sync.md) and
[engineering review](docs/engineering-review.md) for details.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
