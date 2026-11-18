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

## Deploy to Vercel

The repository supports two deployment targets: Vinext/Cloudflare Sites via `npm run build`, and Next.js/Vercel via `npm run build:vercel`. `vercel.json` selects the Next.js build automatically. Import this repository with the project root set to the folder containing `package.json`. Use the Next.js framework preset. Remove any dashboard override that still runs the Vinext build; the build command must be `npm run build:vercel`, and output directory `.next`.

Admin saves require a Cloudflare D1 database. In Vercel Project Settings → Environment Variables, set these server-only values for each deployment environment:

- `CLOUDFLARE_ACCOUNT_ID`: your Cloudflare account ID.
- `CLOUDFLARE_D1_DATABASE_ID`: a D1 database ID from that account.
- `CLOUDFLARE_D1_API_TOKEN`: a Cloudflare API token scoped to D1 Edit on that account.

Apply `drizzle/0000_slow_vengeance.sql` to that D1 database before using admin login. You can run the SQL in the Cloudflare D1 console. For an existing database that already has the settings, sessions, and attempts tables, do not reapply the migration. Redeploy Vercel after setting the variables. Never prefix these values with NEXT_PUBLIC_ or commit a token.

Without database variables, the public page displays the configured default profile and admin login explains the missing configuration. Once connected, settings and sessions persist in D1 through its server-side HTTP API. Connecting a different database starts separate settings; the existing ChatGPT Site database does not transfer automatically.

The Cloudflare Sites build continues to use native D1 bindings; only Next.js replaces that module with the Vercel adapter.
