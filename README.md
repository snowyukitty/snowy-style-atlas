# Website Style Atlas

[Browse the live atlas](https://websites-style.pages.dev/) ·
[Seal index](https://websites-style.pages.dev/demos/seal-index/) ·
[Scroll-drawn path](https://websites-style.pages.dev/demos/scroll-draw-path/)

A Next.js atlas of website MVP patterns distilled from high-craft product sites,
curated design galleries, and source-readable GitHub templates.

The project is intended as a practical starting point for future website builds:
each entry includes reference links, visual tokens, section recipes,
implementation notes, and a starter prompt.

## Current Scope

- 13 researched website patterns across SaaS, fintech, developer platforms,
  marketplaces, product launches, galleries, and open-source templates.
- Filterable atlas UI with category, tone, complexity, sorting, grid/compact views,
  live CSS previews, and detail studies.
- Research notes in `docs/research.md`, plus the October 2026 follow-up:
  expressive Japanese and international site teardowns
  (`docs/research-expressive-sites-2026-10.md`) and an advanced web effects
  guide with a verified browser support table
  (`docs/research-effects-2026-10.md`). The `*-agy.md` and `*-grok.md` files are
  the raw delegate reports, kept as evidence and marked untrusted.
- Two static effect demos in `public/demos/` (`seal-index`, `scroll-draw-path`),
  served as plain files with no build step. See `public/demos/README.md`.
- [Readable, compact interfaces](docs/readable-interface-lessons.md): practical
  lessons on information density, modular structure, mobile task flow, accurate
  states and verification, with a reusable cross-project improvement prompt.
- Where to pick up next: `docs/handoff.md`.

## Development

```bash
npm run dev
```

The configured local URL is:

```text
http://localhost:9913
```

## Verification

```bash
npm run lint
npm run build
```

## Cloudflare Pages

The production site uses Direct Upload. From a clean checkout with the
production Pages account selected, build a fresh export in PowerShell:

```powershell
npm ci
npm run lint
$env:ATLAS_STATIC_EXPORT = "1"
try { npm run build } finally { Remove-Item Env:ATLAS_STATIC_EXPORT }
```

After a successful build, exclude the two documentation files from the export:

```powershell
Remove-Item -LiteralPath out/demos/README.md, out/favicon-head.html
wrangler pages dev out
```

Check search, detail tabs and closing the dialog on desktop and mobile.
Review the upload directory for static HTML, Next.js browser assets and route
payloads, icons, the web manifest and the two demos only. Keep Functions,
source maps and development files out of the deployment. To publish the
reviewed export to the existing production project, run:

```powershell
wrangler pages deploy out --project-name websites-style --branch main
```

Verify the live links above and confirm that an unknown path returns 404.
Run a normal `npm run build` before using `npm start` again.

## Adding A Pattern

Add a new object to `src/data/websiteStyles.ts` with:

- reference sites and GitHub/template sources
- fit, tone, complexity, tags, and score
- visual tokens
- MVP sections, techniques, build notes, and starter prompt

Keep entries practical: the goal is not to clone a site, but to capture the
design and implementation decisions that make a strong MVP easier to build.
