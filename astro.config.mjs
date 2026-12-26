import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site: no adapter needed for Cloudflare Pages.
export default defineConfig({
  // Your live URL. Used for canonical links, the sitemap and social previews. Change it if you add a custom domain.
  site: 'https://footballpundemonium.pages.dev',
  // Builds sitemap-index.xml from your pages on every build (404 is left out).
  integrations: [sitemap()],
});
