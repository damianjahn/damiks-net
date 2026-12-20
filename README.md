# damiks.net

Personal homepage and professional portfolio for Damian Jahn. Built with [Astro](https://astro.build/) as a static site and hosted on GitHub Pages at [https://damiks.net](https://damiks.net).

Content lives in `src/data/` so experience, stats, skills, and links can be updated without touching layout code.

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

The dev server prints a local URL (usually `http://localhost:4321`).

Other useful commands:

```bash
npm run check    # Type-check Astro and TypeScript files
npm run build    # Production build into dist/
npm run preview  # Serve the production build locally
```

To reproduce the `testing` preview build locally:

```bash
ASTRO_SITE=https://damianjahn.github.io ASTRO_BASE=/damiks-net npm run build
```

## `testing` → `production` workflow

1. Open a pull request into **`testing`**.
2. CI (`.github/workflows/ci.yml`) runs `astro check` and `astro build` on the pull request.
3. After review, merge into `testing`.
4. When `testing` looks right, promote it to **`production`** (merge or fast-forward).
5. A push to `testing` or `production` runs `.github/workflows/deploy.yml`. The same workflow can also be started manually with **workflow_dispatch**.

`testing` publishes a live preview to [https://damianjahn.github.io/damiks-net/](https://damianjahn.github.io/damiks-net/) and does not claim the custom domain. `production` publishes the live site to [https://damiks.net](https://damiks.net).

## Swap in a real headshot

The homepage currently shows a styled **DJ** monogram placeholder.

To use a photo:

1. Add a square or portrait image named `headshot.jpg` to `public/` (`.jpeg`, `.png`, and `.webp` also work).
2. Rebuild or refresh the dev server.

The hero automatically uses `public/headshot.jpg` when that file is present. You can also keep the original in `src/assets/` as a backup, but the live site reads the file from `public/`.

## Links and activity feeds

Professional and personal links live in `src/data/links.ts`. The homepage shows direct cards for LinkedIn, GitHub, email, Instagram, X, Threads, and Strava.

Until live items are synced, the **Latest from around the web** area shows profile CTAs instead of empty boxes.

### Pin featured X posts

X's free API cannot read posts, so featured `@ItsDamiks` cards are curated in `src/data/featured-x.ts`.

1. Open `src/data/featured-x.ts`.
2. Add 2–3 objects with a post `url`, short `excerpt`, and optional `date`.
3. Rebuild or merge the change through `testing` → `production`.

Leave the array empty to keep the follow CTA.

### Optional Threads and Strava auto-sync

`.github/workflows/sync-feeds.yml` runs daily at 06:00 UTC and can also be started with **workflow_dispatch**. It checks out `production`, runs `scripts/sync-feeds.mjs`, and commits `src/data/feeds.json` only when new public items are fetched. That commit then triggers the Pages deploy.

If the secrets below are missing, the script exits `0` and leaves `feeds.json` unchanged. The site keeps showing the Threads and Strava profile cards.

GitHub scheduled workflows run from the repository default branch. After this workflow is merged, make sure the default branch contains `sync-feeds.yml`, or start it with **workflow_dispatch** once it is available there.

#### Threads secret

1. Create a Meta Threads app and generate a long-lived user access token with permission to read your posts.
2. In the GitHub repository, open **Settings → Secrets and variables → Actions**.
3. Add `THREADS_ACCESS_TOKEN`.

#### Strava secrets

1. Create a Strava API application and complete the OAuth flow once to obtain a refresh token with activity read access.
2. Add these Actions secrets:
   - `STRAVA_CLIENT_ID`
   - `STRAVA_CLIENT_SECRET`
   - `STRAVA_REFRESH_TOKEN`

The sync keeps only public activities and stores distance, duration, date, type, name, and the activity URL. Private activities, GPS polylines, and start coordinates are never written to the site.

Local dry run without secrets:

```bash
node scripts/sync-feeds.mjs
```

## GitHub Pages setup


1. In the GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. After the first successful deploy from `production`, set the custom domain to `damiks.net` and enable **Enforce HTTPS** once DNS has propagated.

`public/CNAME` already contains `damiks.net`, so production deploys keep the custom domain. Preview deploys from `testing` remove `dist/CNAME` so they publish only to the GitHub Pages project URL.

### DNS records for `damiks.net`

At the DNS provider for `damiks.net`, create:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `damianjahn.github.io` |

Apex (`damiks.net`) uses the A/AAAA records. `www.damiks.net` should CNAME to `damianjahn.github.io`. After DNS resolves, GitHub Pages can issue the HTTPS certificate.
