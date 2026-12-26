# Football Pundemonium (Astro)

Static Astro site. No adapter needed.

## Run locally
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # outputs to dist/

## Deploy to Cloudflare Pages
- Framework preset: Astro
- Build command: npm run build
- Build output directory: dist
- Node: the .nvmrc file sets Node 22. If your build uses an older Node, add an environment variable NODE_VERSION = 22.

## Edit settings
src/config.js holds the YouTube channel link and ID and the Formspree form URL.

## Google Search Console
1. Deploy the site. The file `public/google08e69519505d3eef.html` is already included.
2. In Search Console add a URL-prefix property: https://footballpundemonium.pages.dev/
3. Choose the HTML file method and click Verify.
4. Open Sitemaps and submit `sitemap-index.xml`.
5. Use URL Inspection on the home page and click Request indexing.

## SEO files
- Head tags (title, description, canonical, Open Graph, Twitter, JSON-LD): src/layouts/Layout.astro
- Social preview image: public/og-image.png (1200x630)
- robots.txt: src/pages/robots.txt.ts. The sitemap is generated automatically on each build.
