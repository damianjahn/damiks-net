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

## `testing` → `production` workflow

1. Open a pull request into **`testing`**.
2. CI (`.github/workflows/ci.yml`) runs `astro check` and `astro build` on the pull request.
3. After review, merge into `testing`.
4. When `testing` looks right, promote it to **`production`** (merge or fast-forward).
5. A push to `production` runs `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages. The same workflow can also be started manually with **workflow_dispatch**.

`testing` is the review branch. `production` is the live branch for [damiks.net](https://damiks.net).

## Swap in a real headshot

The homepage currently shows a styled **DJ** monogram placeholder.

To use a photo:

1. Add a square or portrait image named `headshot.jpg` to `public/` (`.jpeg`, `.png`, and `.webp` also work).
2. Rebuild or refresh the dev server.

The hero automatically uses `public/headshot.jpg` when that file is present. You can also keep the original in `src/assets/` as a backup, but the live site reads the file from `public/`.

## GitHub Pages setup

1. In the GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. After the first successful deploy from `production`, set the custom domain to `damiks.net` and enable **Enforce HTTPS** once DNS has propagated.

`public/CNAME` already contains `damiks.net`, so GitHub Pages will keep the custom domain on each deploy.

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
