import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// CF_PAGES is set by Cloudflare's build: never deploy a form that cannot send.
if (process.env.CF_PAGES && !process.env.PUBLIC_TURNSTILE_SITE_KEY) {
  throw new Error('PUBLIC_TURNSTILE_SITE_KEY is missing: the enquiry form would not work.');
}

export default defineConfig({
  site: 'https://hashels.com',
  integrations: [sitemap()],
  // The CSP forbids inline scripts and data: fonts, so never inline assets.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
