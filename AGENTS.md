# Agent Notes

Working notes for AI coding assistants on this repo.

## What this is

Static personal blog at `https://www.murdo.ch`, built with Astro and deployed to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`.

## Stack

- Astro 7 (static output)
- MDX for posts (`@astrojs/mdx`)
- `@astrojs/sitemap`, `@astrojs/rss`
- `@astrojs/markdown-remark` to keep the unified markdown processor instead of Astro 7's Sätteri default. See the gotcha below before changing it.
- `sharp` for image optimisation, on stable `^0.35.6`

Both CI and local dev run Node 26.13.1, pinned in `.mise.toml` and in `deploy.yml`'s `node-version`. Keep the two in step — without the `.mise.toml` pin this repo follows the global mise `node = "latest"` and drifts away from CI on the next `mise up`. Astro 7's documented minimum is Node 22.12.

## Commands

```bash
npm install         # first time / after dep changes
npm run dev         # localhost:4321
npm run build       # outputs to ./dist
npm run preview     # serve the built ./dist
```

## Layout

```
src/
├── content.config.ts        # collection schema + glob loader
├── content/posts/<slug>/    # one directory per post
│   ├── index.mdx            # post body + frontmatter
│   └── *.{jpg,png,webp}     # hero + inline images live alongside
├── pages/
│   ├── index.astro          # post listing
│   ├── posts/[...slug].astro
│   └── rss.xml.js
├── layouts/BlogPost.astro
├── components/              # BaseHead, Header, Footer
├── styles/global.css
└── consts.ts                # SITE_TITLE, SITE_DESCRIPTION, SITE_IMAGE
```

## Post conventions

- Directory names are numbered + kebab-case: `7-elden-ring`, `8-next-thing`. Keep numbering sequential.
- The post URL is derived from the directory name (`/posts/7-elden-ring/`). Renaming a directory breaks the URL.
- Required frontmatter (see `src/content.config.ts` for the source of truth):
  ```yaml
  title: string
  description: string
  pubDate: Month DD YYYY
  heroImage: ./relative-path.{jpg,png,webp}
  heroAlt: string
  published: boolean   # defaults to false; set true to make visible
  ```
- Hero images render at 800×450 with `<Picture>` and the `formats={["avif","webp","jpg","png"]}` array. Source images should be ≥800×450 (Astro 6 won't upscale).
- Inline images: import as ES modules and pass to `<Picture>` (see `src/content/posts/3-assassins-creed-shadows/index.mdx` for the pattern).

## Design

All of it lives in `src/styles/global.css`. There is no component-scoped CSS.

- **Two faces, two jobs.** Newsreader (serif) sets everything you read: body copy, headings, post titles, descriptions. JetBrains Mono sets the machinery around it: the top bar, the `#` section labels, dates, project names, the statusline footer, captions and code. Keep that split when adding anything, or the page stops holding together.
- **Newsreader italic is a third `@font-face` and is deliberately not preloaded.** Only a page with an `<em>` in it fetches the file.
- **The light and dark palettes are the same variable names twice**, once in `:root` and once under `@media (prefers-color-scheme: dark)`. Nothing else in the stylesheet hardcodes a colour, so a new rule should reach for a variable rather than a hex value. There is no toggle, by choice.
- `--maxw` is the reading column and `--wide` is what the post cover breaks out to above 880px.

## Gotchas

- **`© 1978 AD` in `src/components/Footer.astro` is intentional.** It's Stephen's year of birth, not a placeholder. Don't "fix" it.
- **Astro 7 defaults to the Sätteri markdown processor, and `astro.config.mjs` overrides it to `unified()`.** This used to be load-bearing: `astro-embed` ran through `astro-auto-import`, a remark plugin that hard-errored under Sätteri. `astro-embed` was removed in December 2026, so the override is now preference, not necessity. Dropping it would re-render every post through a different processor, so treat that as its own change with its own review, not a tidy-up.
- **There are no YouTube embeds, by choice.** A post with a `video:` in its frontmatter leads with its own `heroImage` as a poster, with a play badge linking out to YouTube (see `BlogPost.astro`). Nothing is fetched from YouTube, so no player script, no third-party connection, and no cookie consent question. A bare YouTube URL in MDX is now just a URL: link it by hand.
- **URLs are slug-derived from directory names.** Migration from Astro 4's legacy collections to the Content Layer API preserved this. `post.id` for an `index.mdx` file equals the parent directory name.
- **A project's `status` in `consts.ts` only renders when it isn't `live`.** Being on the now list already says a thing is live, so printing it against all five was decoration. Set `building`, `paused` or `archived` and the label appears.
- The RSS feed lives at `/rss.xml`. Autodiscovery is wired up in `BaseHead.astro`.

## Where to look

- [`README.md`](./README.md): basic setup
- [`ROADMAP.md`](./ROADMAP.md): outstanding papercuts, planned improvements, and the writing backlog

## Working with this repo

- Don't auto-commit. Make the changes, summarise what changed, and let Stephen commit.
- Run `npm run build` after non-trivial changes to confirm nothing's broken.
- For UI/styling changes, prefer running the dev server and verifying in a browser over guessing from the diff.
