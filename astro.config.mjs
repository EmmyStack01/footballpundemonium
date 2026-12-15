import { defineConfig } from 'astro/config';

// Static site: no adapter needed for Cloudflare Pages.
export default defineConfig({
  // Your live URL. Used for canonical links, the sitemap and social previews. Change it if you add a custom domain.
  site: 'https://footballpundemonium.pages.dev',
});
