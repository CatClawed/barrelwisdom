# Barrel Wisdom

A fansite for the long running Atelier series, as well as other Gust games.

https://barrelwisdom.com

![barrel](https://barrelwisdom.com/media/main/barrelwisdom.svg)

# Commands

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |
| `npx astro dev --force`   | Force rebuilds cache                             |

## Cloudflare deployment

The Cloudflare Pages Free plan allows 20,000 files per site. This site currently
generates roughly 67,000 localized game and category pages, so
`npm run build:cloudflare` builds the site once and stages it as:

- `cloudflare-dist/pages/`: root routes, shared assets, and all public files.
- `cloudflare-dist/workers/<shard>/`: game-route files split across Workers
  Static Assets deployments.

The Pages project remains the origin for the hostname. Worker routes serve game
path prefixes before requests reach Pages. Shards are kept below an 18,000-file
budget by default, leaving headroom below Cloudflare's 20,000-file Free limit.
The build fails with a count if a staged deployment exceeds its configured
budget.

To deploy the test site locally without touching live production, install
Wrangler through `npm ci`, use a separate test Pages project (do not point
`CF_PAGES_PROJECT` at the live production Pages project), and set:

```sh
export CLOUDFLARE_API_TOKEN=...
export CLOUDFLARE_ACCOUNT_ID=...
export CF_SITE_HOST=test.barrelwisdom.com
export CF_ZONE_NAME=barrelwisdom.com
export CF_PAGES_PROJECT=barrelwisdom-test
export CF_PAGES_BRANCH=prod-testing
npm run deploy:cloudflare
```

The deployment defaults to `test.barrelwisdom.com` in the `barrelwisdom.com`
zone (using `barrelwisdom-test-<shard>` Worker names so test deploys do not
overwrite production `barrelwisdom-<shard>` Workers). Set `CF_SITE_HOST` to
`barrelwisdom.com` when deploying production from `v3-main`. Attach the selected
hostname to its respective Pages project in Cloudflare before deploying. The
Workers use zone routes to serve sharded paths on that hostname.

The GitHub Actions workflow deploys:

- `prod-testing` -> `test.barrelwisdom.com` using `CF_TEST_PAGES_PROJECT` (and
  optionally `CF_TEST_SITE_HOST`, `CF_TEST_PAGES_BRANCH`).
- `v3-main` -> `barrelwisdom.com` using `CF_PROD_PAGES_PROJECT` (and optionally
  `CF_PROD_SITE_HOST`, `CF_PROD_PAGES_BRANCH`).

Configure `CLOUDFLARE_ACCOUNT_ID` and `CF_ZONE_NAME` (optional) as repository
variables, and `CLOUDFLARE_API_TOKEN` as a repository secret with `Workers
Scripts: Edit`, `Cloudflare Pages: Edit`, and `Workers Routes: Edit` permissions.

Public assets are currently staged with the Pages root deployment. If `public/`
image additions eventually push `cloudflare-dist/pages/` near the 18,000-file
budget, either add `games/<game>` prefixes to `scripts/cloudflare-shards.mjs`
or host images via Backblaze B2 (`/media`) / R2.

# License

Code is under GPL-3.0. Content within `src/content` and any other game data is under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) unless a different license is indicated on the page.

Bear in mind, just because you CAN use my stuff doesn't mean I won't think you're a dickhead for using it.

If you are copying my data for a Fandom wiki, one of my primary regrets for the licensing of this site is that I did not craft a specific 'Fuck Fandom' license. Don't support Fandom.
