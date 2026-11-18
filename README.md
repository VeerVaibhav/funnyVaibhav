# Vaibhav’s link space

Anime-inspired link page built with React, Vinext, Cloudflare D1, and authentic Sakuga VFX web components.

## Run locally

- `npm ci`
- `npm run build`
- Apply the SQL migration with `node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_slow_vengeance.sql`
- `npm start -- --port 5173` (production preview), or `npm run dev` for editing.

Visit `/admin` and enter the password supplied when this project was created. Authentication runs on the server; sessions use opaque tokens in HttpOnly cookies and expire after 24 hours. Failed sign-ins are rate limited. Data is saved in D1 and shared across visitors. Local and hosted databases are separate.

The editor supports profile text, avatar URL, link titles/descriptions/destinations/icons, ordering, visibility, featured links, theme, accent color, and petal density. Save changes to publish edits to the database. LinkedIn is highlighted alongside the portfolio, GitHub, Instagram, and Kryfo links.

## Checks

`npx tsc --noEmit` and `npm run build`.
Set `TEST_ADMIN_PASSWORD` to your admin password and run `node scripts/check-api.mjs` against a running local preview. This checks authentication, origin validation, URL validation, persistence, and logout, restoring the original profile at the end.

## Attribution

Sakuga VFX by finktheartist (MIT): https://github.com/finktheartist/sakuga-vfx
Installed using `npx shadcn@latest add finktheartist/sakuga-vfx/button` and the corresponding input, toggle, slider, checkbox, toast, and tooltip registry items. License is included in `public/sakuga-vfx/LICENSE`.

The background and profile illustration are original SVG artwork. Ambient sound is generated locally with Web Audio and starts only after visitor interaction. Reduced motion is respected.
