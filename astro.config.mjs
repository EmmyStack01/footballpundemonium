import { defineConfig } from 'astro/config';

// Static site: no adapter needed for Cloudflare Pages.
export default defineConfig({
  // Change this to your real domain once you have it (used for canonical/OG links).
  site: 'https://footballpundemonium.pages.dev',
});
