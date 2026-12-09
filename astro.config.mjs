// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Default: GitHub Pages project site, https://muskanjindal22.github.io/muskan-portfolio/
// Spacefast (served at the domain root):
//   SITE_URL=https://muskan-portfolio.space.fast BASE_PATH=/ npm run build
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://muskanjindal22.github.io',
  base: process.env.BASE_PATH ?? '/muskan-portfolio',
  trailingSlash: 'ignore',
  integrations: [
    // Keep only the canonical trailing-slash URL for the home page.
    sitemap({ filter: (page) => page.endsWith('/') }),
  ],
  image: {
    layout: 'constrained',
  },
});
