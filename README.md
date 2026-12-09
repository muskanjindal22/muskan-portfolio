# Muskan Jindal — Portfolio

Personal portfolio for **Muskan Jindal**: WordPress Developer, Customer Success Manager and AI-Powered Web Creator.

Built with [Astro](https://astro.build) (TypeScript strict) and plain CSS. No UI framework, and only a few lines of vanilla JS (mobile menu, FAQ accordion, scroll reveals).

Live: https://muskan-portfolio.space.fast/ (Spacefast builds `main` automatically; pull requests get a preview)

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321/muskan-portfolio/
npm run build      # production build into dist/
npm run preview    # serve the production build
npm run check      # type + template checks (astro check)
```

## Updating content

All text, links and placeholders live in **`src/data/site.ts`**. Search it for `todo(` to find
anything still to fill in. Placeholders show on the page with a dashed outline until replaced.

- **Projects:** edit `projects` in `site.ts`. To show a screenshot, put an image in `src/assets/work/`,
  import it at the top of `site.ts` and set `image:` on the project.
- **Portrait:** the original lives in `_assets/IMG_1606.jpg` (never modified). Run `npm run portrait`
  to regenerate the processed crops (`src/assets/`) and the Open Graph image (`public/images/`).

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml` (`withastro/action`) and publishes to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

`site` and `base` in `astro.config.mjs` default to the Spacefast domain root. The GitHub Pages workflow sets `SITE_URL` and `BASE_PATH` for `https://muskanjindal22.github.io/muskan-portfolio/`.

## Structure

```
_assets/            original photo (source of truth)
scripts/            portrait processing + screenshot helper
src/data/site.ts    ALL content and TODO placeholders
src/components/     one component per section
src/layouts/        <head>, SEO, Open Graph, JSON-LD
src/styles/         design tokens + global styles
src/pages/          index page, robots.txt
```
