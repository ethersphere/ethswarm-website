# ethswarm-website

The new [ethswarm.org](https://www.ethswarm.org), Swarm Foundation's website.

Next.js (Pages Router) · React · TypeScript · Tailwind CSS 4 · static export.

## Develop

Requires Node 24.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in /out
npm run check    # typecheck + lint
```

## Analytics

Matomo is off unless `NEXT_PUBLIC_MATOMO_SITE_ID` is set at build time. Only the live
build sets it.
