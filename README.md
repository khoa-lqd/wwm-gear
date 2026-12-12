# WWM Gear Check

Screenshot your Where Winds Meet gear (global English client) and see how close it is to best in slot for your build:
a graduation %, the wrong lines and low rolls on each piece, what to retune or replace first, and which stats your
whole set is missing or has too much of.

- Static site in `public/` (vanilla JS, no build step) served by a Cloudflare Worker (`src/worker.js`).
- `POST /api/read` sends one screenshot to a Workers AI vision model (`@cf/google/gemma-4-26b-a4b-it` by default,
  set `MODEL` in `wrangler.jsonc`) and returns the tooltip as JSON. The image is not stored.
- All rating happens in the browser: `public/js/score.js`, with data in `public/js/data/`.
- How the rating works and where the numbers come from: [docs/research.md](docs/research.md).

## Run

```powershell
npm install
npm test
npm run dev:local   # no Cloudflare login; /api/read returns a sample tooltip
```

`npm run dev` uses the real Workers AI model, which needs `npx wrangler login` first.

## Deploy

```powershell
npx wrangler login
npm run deploy
```

Workers AI bills per token above the free daily allowance; the Worker limits each visitor to 20 reads a minute.

## Updating for a new patch

- Max rolls per tier: `public/js/data/stats.js` (`CAP_ROWS`).
- Build targets: `public/js/data/builds.js` (one entry per build: the 5 wanted lines of each piece, the 40-line plan, the avoid list).
- Run `npm test` after any change.
