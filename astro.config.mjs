// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://muskanjindal22.github.io/muskan-portfolio/
export default defineConfig({
  site: 'https://muskanjindal22.github.io',
  base: '/muskan-portfolio',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  image: {
    layout: 'constrained',
  },
});
