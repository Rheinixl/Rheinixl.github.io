# Stuart Lin’s portfolio

Seven static Astro pages and a custom 404 page for the root of `https://xiaostuartlin.com/`. All the content and navigation links render to HTML. A small script controls the mobile menu. Lora, Inter and IBM Plex Mono are served locally, with their licenses in `public/licenses/`.

## Local development

Use Node 24 and pnpm 11.25.0. On a machine with Node and npm, install pnpm with `npm install --global pnpm@11.25.0` if necessary. From the project root, run these commands.

```sh
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1
```

Open the address in the terminal, normally <http://127.0.0.1:4321/>. Stop with Ctrl+C. Keep development local, since the folder includes private research materials.

| Command | Purpose |
| --- | --- |
| `pnpm check` | Type-check Astro and TypeScript |
| `pnpm build` | Generate `dist/`, then check the output |
| `pnpm run ci` | Run both steps as the Pages workflow does |
| `pnpm preview --host 127.0.0.1 --port 4323` | Serve the most recent build at <http://127.0.0.1:4323/> |

The output checks cover local links, fragments, assets referenced in HTML, titles, descriptions, main headings, structured identity data, sitemap coverage and document exclusions. After design changes, review at 375, 768 and 1440 pixels. Use Tab, Enter and Escape to try the mobile menu. Check the traveler, moon, button contrast and panel links.

## Content and layout

- Edit `src/data/profile.ts` for identity, contact links, navigation, education, skills and experience. Update narrative copy and individual page metadata in `src/pages/` too.
- Add an object to `publications` in `src/data/work.ts`, newest first. Use the exact author order and byline. Supply a verified publisher link and DOI only when available. The first item is featured on Home. Publications and CV list all entries. The publications page generates scholarly article metadata.
- Add an object to `projects` in the same file. The first three appear on Home. Use `repo` for a public repository, `detail` for an optional page, and `thumbnail` for a decorative image such as `/images/projects/example.webp` under `public/`. An icon is the default when no screenshot is available. The CV currently skips the first project because it already covers the thesis.
- Edit `src/pages/research.astro` to revise the study narrative. Keep the current thesis and future work separate from completed results. Check performance claims against the paper, including the calibration limitation.
- `src/layouts/Site.astro` controls canonical URLs, previews, schema and the shared page shell. Find reusable UI in `src/components/`, with shared and homepage styles in `src/styles/`.
- Edit the SL monogram and three profile illustrations in `src/assets/panel/`. Each quick link in `src/components/ProfilePanel.astro` names its own SVG. The shared grid background lives in `src/styles/home.css`.
- To replace the background, provide a wide 16:9 landscape and a 9:16 phone composition with the same names in `src/assets/`. See [the artwork notes and prompts](ARTWORK.md). Astro generates WebP variants and a 1200 × 630 social image.

## Private material and editorial review

`Reference/`, `private/`, `tmp/` and build products are ignored by Git. Keep original documents outside `public/` and never upload this entire directory as a static site. Only `dist/` is intended for hosting.

- Keep CV downloads disabled until a separate public copy has been explicitly approved. The HTML CV offers an email request. Never replace the original with a redacted version. Review all personal details, metadata and embedded links before enabling a single approved path in Git, the output checker and the CV page.
- Link to the conference-hosted paper. Do not add a local copy without redistribution permission.
- Inspect the Git index separately from the static build. Check `git diff --cached --name-only`, `git ls-files` and, for an existing repository, `git log --all --name-status`. Ignore rules cannot protect files already tracked or committed.

## GitHub Pages

The repository target is `Rheinixl/Rheinixl.github.io`. The site has no path prefix. The [Astro Pages guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) describe the underlying deployment.

1. After approval, initialize Git if needed, check the staged files carefully, and push the source including `pnpm-lock.yaml`, `pnpm-workspace.yaml` and `.github/workflows/pages.yml` to the repository’s default branch. Keep the local reference and private directories untracked.
2. In repository Settings → Pages, use GitHub Actions as the source and `xiaostuartlin.com` as the custom domain. Enable Enforce HTTPS once the certificate is ready. [GitHub ignores the repository’s `CNAME` file for custom workflows](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), so leave it out.
3. When publication is approved, open Actions → Deploy Astro to GitHub Pages → Run workflow on the default branch. The workflow is manual only. It uses Node 24 and pnpm, then uploads the static build and deploys it through the github-pages environment.
4. Check all pages, social preview URLs, HTTPS, `/robots.txt` and `/sitemap-index.xml` on the live domain. Optionally submit the sitemap to Google Search Console. Search visibility depends on indexing.

## Changing domains

Update `site` in `astro.config.mjs` and the expected origin in `scripts/check-site.mjs` to the new HTTPS origin. Canonical URLs, schema, social image URLs, sitemap and robots follow this setting. Keep root-relative navigation for a root-hosted site. Verify domain ownership, set the custom domain under Pages, configure DNS and enable HTTPS following [GitHub’s custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site). Rebuild, deploy after approval, and check indexing on the new domain.
