# Vaibhav’s link space

Anime-inspired link page with Sakuga VFX, a customizable profile, and a password-protected `/admin` editor. Profiles, sessions, and login attempts are stored in Neon Postgres. Credentials stay on the server.

## Local setup

1. `npm ci`
2. Create `.env` with `DATABASE_URL` (your Neon Postgres connection string).
3. Apply `db/migrations/001_storage.sql` in the Neon SQL editor, or run `node --env-file=.env scripts/setup-neon.mjs`.
4. `npm run build:vercel`
5. `npm run start:vercel`

The supplied local `.env` is ignored by Git and contains your `DATABASE_URL`. Never expose `DATABASE_URL` through `NEXT_PUBLIC_` variables.

Server-side routes query Neon Postgres directly via `@neondatabase/serverless`; public visitors read the profile through `/api/settings`. Sessions use hashed opaque tokens and HttpOnly cookies, expire after 24 hours, and login attempts are rate limited.

## Vercel deployment

Import the repository with the root set to the directory containing `package.json`. `vercel.json` selects Next.js, build command `npm run build:vercel`, and output directory `.next`. Remove conflicting dashboard overrides.

Add `DATABASE_URL` in Vercel Project Settings → Environment Variables for your deployment environment, then redeploy. The ignored local `.env` is not uploaded by Git. The public page shows the default profile if `DATABASE_URL` is missing; admin login explains the missing configuration.

The Neon database has been initialized with the tables in `db/migrations/001_storage.sql`. Existing Cloudflare data is separate and is not automatically transferred. The configured default profile includes your full name, profile picture, and five links with LinkedIn highlighted.

## Editing and checks

Use `/admin` to customize the profile, link titles/descriptions/destinations/icons, order, visibility, featured links, theme, accent, and petal density. Save changes to persist them for all visitors.

`npm run build:vercel` builds and type-checks the Vercel app. Set `TEST_ADMIN_PASSWORD` and run `node scripts/check-api.mjs` against a server on port 5173 to verify login, URL validation, origin checks, saving, and logout. The check restores the profile after testing.

The original Vinext renderer remains available with `npm run dev` and `npm run build`; application storage uses Neon Postgres on both targets.

## Attribution

[Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) by finktheartist (MIT). Original component files and license are in `public/sakuga-vfx/`. The background is original SVG artwork, profile photo comes from your portfolio, and ambient sound is generated with Web Audio after visitor interaction. Reduced motion is respected.
