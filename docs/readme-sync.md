# README maintenance

The repository overview is generated from the same sources used by the public website.

- `src/content/profile.ts`: biography, career impact, engineering focus, projects, the public package catalog, experience, résumé skills and their shared grouping (through `groupSkills`), education and contact links.
- `src/content/pressjet.ts`: PressJet summary and measurements.
- `src/content/tech-icons.ts`: the vector paths used by the résumé's technology tiles. Generated SVGs preserve the source artwork and colors. Monochrome marks use a neutral color so they remain visible on both GitHub themes.
- `src/services/blog.ts` and `src/content/blog/*.mdx`: article titles, descriptions and covers. The homepage and README share the featured order in `FEATURED_ARTICLES` in `profile.ts`.
- `public/images/`: the same portrait, project marks, company logos and article covers used on the site.

Use Node.js 24 and pnpm. After editing content, run:

```sh
pnpm readme:sync
pnpm readme:check
```

Commit the generated README and icons with the content changes. The check detects missing images, stale copy and stale generated icons. Image paths are repository-relative, so GitHub displays the images without depending on external badge or icon services. If a new article uses an external cover, save it under `public/images/` and update its front matter.

The workflow validates pull requests and regenerates the documentation after pushes to main. Its main-branch job can commit only the README and generated icon directory. If branch protection prevents an automated commit, the workflow fails visibly. Regenerate the files in a PR in that case.

The README emphasizes engineering work, with the résumé’s technical skills available in a collapsed reference. Historical article covers retain the measurements printed on them.

Navigation, engineering topics and social links use linked SVG badges in the same generated directory. The script renders Lucide icons locally and reads labels and destinations from the site data. Each engineering badge opens its corresponding article.

## Résumé downloads

Edit `src/content/profile.ts` for portfolio and résumé data. The summary comes from `sections.about.content`, with Markdown emphasis removed for plain text. The résumé selects projects with nonempty `resumeHighlights` and excludes projects marked `In development`. Credentials live under `resume.credentials`. There is no separate résumé document to maintain.

Both download buttons normally render the print template with PressJet in a browser worker. When the browser reports data saver, 2G or slow 2G, the buttons request the PDF directly from the same-origin PressJet endpoint to avoid downloading the engine. If the worker fails, the server renders the same template and returns a fresh PDF with caching disabled. The server may reuse the compiled engine and font data. Do not commit generated PDFs. The shared font list in `src/lib/resume-engine.ts` should match the weights used in the print template. Run the normal dev or build script to copy the WebAssembly engine before testing downloads.
