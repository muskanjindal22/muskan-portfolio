// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://muskanjindal22.github.io/muskan-portfolio/
export default defineConfig({
  site: 'https://muskanjindal22.github.io',
  base: '/muskan-portfolio',
  trailingSlash: 'ignore',
  integrations: [
    // Keep only the canonical trailing-slash URL for the home page.
    sitemap({ filter: (page) => page.endsWith('/') }),
  ],
  image: {
    layout: 'constrained',
  },
});
