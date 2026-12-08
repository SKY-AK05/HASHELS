import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://hashels.com',
  integrations: [sitemap()],
  // The CSP forbids inline scripts and data: fonts, so never inline assets.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
