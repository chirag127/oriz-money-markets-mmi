// @ts-check
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// Static site for mmi.oriz.in. Reads ../data/latest.json + history at build
// time (the scraper commits it; CF Pages rebuilds on push).
export default defineConfig({
  site: 'https://mmi.oriz.in',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
