# Hosting on Cloudflare Pages

Production: `master` → https://alfacommit.com (and www)
Dev: `dev` → https://dev.alfacommit.com
Test (optional): `test` → https://test.alfacommit.com

## 1. Domain

Register `alfacommit.com` (Cloudflare Registrar sells at cost, or use any registrar and change its nameservers to the two Cloudflare gives you when you add the site to Cloudflare).

## 2. Create the Pages project

Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick `bharat284/alfacommit`.

| Setting | Value |
|---|---|
| Project name | `alfacommit` (gives `alfacommit.pages.dev`) |
| Production branch | `master` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable (both environments) | `NODE_VERSION` = `22` |

Settings → Builds → Branch control: production branch `master`; preview branches "Custom": include `dev` and `test` (so feature branches don't each deploy).

## 3. Environment variables

Settings → Variables and secrets. Production applies to `master`; Preview applies to `dev` and `test`.

| Variable | Production (`master`) | Preview (`dev`, `test`) |
|---|---|---|
| `PUBLIC_SUPABASE_URL` | alfacommit-prod project URL | alfacommit-dev project URL |
| `PUBLIC_SUPABASE_ANON_KEY` | alfacommit-prod anon key | alfacommit-dev anon key |
| `PUBLIC_FORM_ENDPOINT` | live form endpoint | test form endpoint (or empty) |

These are public build-time values (anon keys only, never the Supabase service-role key).

## 4. Custom domains

- Production: Pages project → Custom domains → add `alfacommit.com`, then `www.alfacommit.com`.
- Dev: DNS → add record `CNAME dev → dev.alfacommit.pages.dev` (proxied), then Pages project → Custom domains → add `dev.alfacommit.com`. Cloudflare guide: https://developers.cloudflare.com/pages/how-to/custom-branch-aliases/
- Test (optional): the same with `test` → `test.alfacommit.pages.dev`.

## 5. Keep dev private (recommended)

Zero Trust → Access → Applications → add a self-hosted app for `dev.alfacommit.com` (and `test.`, `*.alfacommit.pages.dev`) allowing only your team's emails. The dev site's robots.txt already blocks search engines, but Access also keeps people out.
