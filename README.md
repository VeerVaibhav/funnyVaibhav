# Vaibhav’s link space

Anime-inspired link page with Sakuga VFX, a customizable profile, and a password-protected `/admin` editor. Profiles, sessions, and login attempts are stored in Supabase Postgres. Credentials stay on the server.

## Local setup

1. `npm ci`
2. Create `.env` with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`).
3. Apply `supabase/migrations/001_storage.sql` in the Supabase SQL editor. Alternatively, set `SUPABASE_DB_PASSWORD` in `.env` and run `node --env-file=.env scripts/setup-supabase.mjs`.
4. `npm run build:vercel`
5. `npm run start:vercel`

The supplied local `.env` is ignored by Git. It also contains the database password, publishable key, anon key, and legacy service-role key for your records. Runtime storage only needs the project URL and server secret key. Never expose the secret key, service-role key, or database password through NEXT_PUBLIC_ variables.

The migration enables RLS and denies direct access to anon/authenticated roles. Server-side routes use the secret key; public visitors read the profile through `/api/settings`. Sessions use hashed opaque tokens and HttpOnly cookies, expire after 24 hours, and login attempts are rate limited.

## Vercel deployment

Import the repository with the root set to the directory containing `package.json`. `vercel.json` selects Next.js, build command `npm run build:vercel`, and output directory `.next`. Remove conflicting dashboard overrides.

Add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in Vercel Project Settings → Environment Variables for your deployment environment, then redeploy. The ignored local `.env` is not uploaded by Git. The public page shows the default profile if storage variables are missing; admin login explains the missing configuration.

The Supabase database has been initialized with the tables in `supabase/migrations/001_storage.sql`. Existing Cloudflare data is separate and is not automatically transferred. The configured default profile includes your full name, profile picture, and five links with LinkedIn highlighted.

## Editing and checks

Use `/admin` to customize the profile, link titles/descriptions/destinations/icons, order, visibility, featured links, theme, accent, and petal density. Save changes to persist them for all visitors.

`npm run build:vercel` builds and type-checks the Vercel app. Set `TEST_ADMIN_PASSWORD` and run `node scripts/check-api.mjs` against a server on port 5173 to verify login, URL validation, origin checks, saving, and logout. The check restores the profile after testing.

The original Vinext renderer remains available with `npm run dev` and `npm run build`; application storage uses Supabase on both targets.

## Attribution

[Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) by finktheartist (MIT). Original component files and license are in `public/sakuga-vfx/`. The background is original SVG artwork, profile photo comes from your portfolio, and ambient sound is generated with Web Audio after visitor interaction. Reduced motion is respected.
