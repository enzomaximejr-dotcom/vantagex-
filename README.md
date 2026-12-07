# VANTAGE: Phase 1 (foundation)

Dark market-analysis terminal built with Next.js, TypeScript and Tailwind, deployed to Cloudflare with `@opennextjs/cloudflare`.

Phase 1 includes the app shell, navigation, dark/light themes, five market category pages, an embedded TradingView chart, a health endpoint, and the provider interface for Phase 2.
It contains **no market data, signals, news or events**. Every panel states what it is waiting for.

## Requirements
- Node.js 20 or newer (`.nvmrc` pins 22)
- npm
- A GitHub account and a Cloudflare account

## Run locally
```bash
npm install
npm run typecheck
npm run dev          # http://localhost:3000
```
Check the API: `curl http://localhost:3000/api/health`

## Test the Cloudflare build locally
```bash
npm run preview      # builds with OpenNext, then serves in the Workers runtime
```
Local secrets for this mode go in `.dev.vars` (copy `.dev.vars.example`). For `npm run dev`, use `.env.local` (copy `.env.example`).

## Deploy: GitHub and Cloudflare
Note: `@opennextjs/cloudflare` deploys to **Cloudflare Workers** (static assets plus a Worker), not classic Pages Functions. You connect it to GitHub from the same **Workers & Pages** area of the dashboard.

1. Push this folder to a new GitHub repository.
   ```bash
   git init && git add . && git commit -m "VANTAGE phase 1"
   git branch -M main
   git remote add origin https://github.com/<you>/vantage.git
   git push -u origin main
   ```
2. Commit `package-lock.json` (created by `npm install`) so builds are reproducible.
3. In Cloudflare: **Workers & Pages** > **Create** > import the GitHub repository.
4. Use these settings:
   - Project/Worker name: `vantage` (must match `name` in `wrangler.jsonc`)
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx wrangler deploy`
   - Root directory: `/`
   - Build variable: `NODE_VERSION` = `22`
5. Save and deploy. Every push to `main` redeploys.

Manual deploy from your machine instead: `npx wrangler login`, then `npm run deploy`.

### API keys (from Phase 2)
Add provider keys in Cloudflare under the Worker's **Settings > Variables and Secrets** as **secrets**. Never use a `NEXT_PUBLIC_` prefix for secrets.

## Project structure
- `src/lib/markets.ts`: categories, TradingView symbol map, later-phase sections
- `src/lib/providers/`: provider contract (`types.ts`) and registry (`index.ts`)
- `src/components/`: AppShell, Workspace, TradingViewChart, Panel, SignalBadge
- `src/app/[section]/`: category pages and placeholders
- `wrangler.jsonc`, `open-next.config.ts`: Cloudflare configuration

## Troubleshooting
- Peer dependency errors: `.npmrc` sets `legacy-peer-deps=true`. Keep it unless `npm install` works without it.
- Worker name mismatch: update both `name` and the `WORKER_SELF_REFERENCE` service in `wrangler.jsonc`.

Educational analysis only, not personalised financial advice. Charts by TradingView.
