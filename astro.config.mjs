// Configures Astro's static build, sitemap, and Markdown syntax highlighting.
// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://ethanisnew.github.io';
const SITE_BASE = '/personal-website';

export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE,
  integrations: [sitemap()],
  build: {
    assets: 'assets',
  },
  devToolbar: {
    enabled: false,
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
