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
