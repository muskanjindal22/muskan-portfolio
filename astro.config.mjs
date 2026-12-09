// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Default: Spacefast, served at the domain root (https://muskan-portfolio.space.fast/).
// Spacefast builds this repo on every push, so the default must work there.
// GitHub Pages project site (set in .github/workflows/deploy.yml):
//   SITE_URL=https://muskanjindal22.github.io BASE_PATH=/muskan-portfolio npm run build
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://muskan-portfolio.space.fast',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  integrations: [
    // Keep only the canonical trailing-slash URL for the home page.
    sitemap({ filter: (page) => page.endsWith('/') }),
  ],
  image: {
    layout: 'constrained',
  },
});
