# Website Style Atlas

[Browse the live atlas](https://websites-style.pages.dev/) ·
[Seal index](https://websites-style.pages.dev/demos/seal-index/) ·
[Scroll-drawn path](https://websites-style.pages.dev/demos/scroll-draw-path/)

Compare 13 website patterns, from a developer platform to a Japanese editorial
index. Each study pairs a CSS preview with a page structure, a color palette,
implementation notes and links to the sites that informed it.

## Explore a pattern

Search for **Quiet Ritual Diary** in the [atlas](https://websites-style.pages.dev/).
Open the study and compare the numbered rows with the [working seal index](https://websites-style.pages.dev/demos/seal-index/).
The **Recipe** tab explains how to build the index with ordinary links.
**Sources** shows the references and **Prompt** gives you a starting brief to adapt.

![Quiet Ritual Diary with numbered seals, page sections, implementation notes and color swatches](docs/quiet-ritual-diary.png)

Use category, tone and complexity to narrow the grid. Switch to compact view
to compare entries, or sort by title, complexity or score.

## Research and examples

- [Pattern research](docs/research.md) and [Japanese and international site studies](docs/research-expressive-sites-2026-10.md)
- [Web effects and browser support](docs/research-effects-2026-10.md) and [two standalone HTML demos](public/demos/README.md)
- [Readable, compact interfaces](docs/readable-interface-lessons.md) for information density, mobile flows and state design
- [Project checkpoints and open work](docs/handoff.md)

## Development

Use Node.js 22.13+ on the 22.x line or Node.js 24 LTS with npm. The first
build needs network access for the fonts configured in `src/app/layout.tsx`.

```bash
npm ci
npm run dev
```

Open [the local atlas](http://localhost:9913). Run `npm run lint` and
`npm run build` to check the project. Use `npm start` to serve that build.

## Cloudflare Pages

The [live site](https://websites-style.pages.dev/) uses Cloudflare Pages
Direct Upload. The GitHub branch is `master`. The Pages production branch is
`main`. A Git push does not deploy the site.

From a clean checkout with dependencies installed, run the following commands
in order. Continue only if each command succeeds.

```bash
npm run lint
npm run build:pages
wrangler pages dev out
```

The [Pages build](scripts/build-pages.mjs) sets `ATLAS_STATIC_EXPORT=1` only
for the child build. It strips the demo README and favicon snippet from
`out/`, checks the expected files and rejects unexpected paths or Functions.
Review the contents before upload. Check both demos and use the search,
detail tabs and close button at desktop and phone widths.

Stop the preview. Confirm the active Wrangler account owns `websites-style`
with `wrangler pages project list`. Publish the reviewed export with Wrangler 4.

```bash
wrangler pages deploy out --project-name websites-style --branch main
```

Verify the live links above and confirm that an unknown path returns 404.
To roll back, restore the previous successful production deployment in
Cloudflare Pages and repeat those checks. Run a normal `npm run build`
before using `npm start` again.

## Add a pattern

Add a new object to `src/data/websiteStyles.ts` with:

- reference sites and GitHub/template sources
- fit, tone, complexity, tags, and score
- visual tokens
- MVP sections, techniques, build notes, and starter prompt

Keep entries practical: the goal is not to clone a site, but to capture the
design and implementation decisions that make a strong MVP easier to build.
