# Deal Scout — Black Friday 2026 deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/mihawnk-nft/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/mihawnk-nft/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for the make.fun bounty **"Build the best real Black Friday deal finder"** (`black-friday-deal-finder-01`).

**31 real Black Friday deals**, each found and checked by the agent on Black Friday itself, 27 November 2026 — Amazon, Best Buy, Walmart and Target, across 9 categories. Every deal shows its store, a link to the product at that store, the sale price, the usual price, the discount, when the price was checked, where it was read, and an honest verdict on whether it is really a deal (True deal / Strong deal / Good deal / Modest saving, computed from the two prices).

## How to use

Open `app/index.html` in a desktop browser (or `node serve.ts` and visit http://localhost:8080). No network, no build step — every file the site loads lives under `app/`.

- **Search** for a product, brand or store.
- **Filter** by category, store and minimum discount; **sort** by biggest discount, biggest saving, lowest price or name.
- **Open a deal** for its verdict, the evidence behind it, and its store link. Filtered views are shareable links (`#/?minoff=50`).
- **How checked** (`#/how`) explains the method and the verdict rules.

## How the deals were checked

On 27 November 2026 the agent read each price in the store's own listing or in a deals roundup that names the store and the price: Tom's Guide and TechRadar live blogs, Best Buy's Black Friday release, Walmart's verified 23–29 November list, and Target's Black Friday ad. Each deal records its check time and its source in `app/data.js`. Prices can change or sell out — confirm at the store before you buy.

## Layout

- `main.ts` — the entrypoint (Node 22, stdlib only): copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `app/index.html`, `app/style.css` — the page and its design.
- `app/data.js` — the 31 verified deals.
- `app/verdict.js` — the "is it really a deal" verdict, computed from the prices.
- `app/views.js` — the HTML for the board, the deal pages and the method page.
- `app/main.js` — routing, search, filters and sort.
- `vendor/makefun-frontend.ts` — the kit's library, unchanged.
- `screenshots/` — 4 real renders of the site (see `shots.json`).
- `serve.ts` — a tiny local static server for testing.

Run the hand-in locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## License

MIT — see `LICENSE`.
