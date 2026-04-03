# Buy'r Data API

**Product ownership and transparency intelligence for AI agents.**

Built by [NCTR Alliance](https://bountyhunter.nctr.live) as a gift for the Buy'r team. This API is yours to own, deploy, and monetize.

## What This Does

AI agents pay micro-USDC to query Buy'r's product ownership data. Every call generates revenue that goes directly to your wallet. The x402 protocol handles all payment verification and settlement — no invoicing, no subscriptions.

## Why This Exists

Buy'r has the best consumer product transparency data on the planet — 1.5 billion products, brand ownership mapping, ingredient analysis, community ratings. AI agents need this data to make smart shopping recommendations. This API lets you monetize that data directly.

## Your Endpoints

| Endpoint | Price | What It Returns |
|---|---|---|
| `GET /` | Free | API directory |
| `GET /health` | Free | Health check + data stats |
| `GET /product/:upc` | $0.01 | Product by barcode — ownership, ingredients, score |
| `GET /search?q=` | $0.01 | Search products by name/brand/category |
| `GET /brand/:name` | $0.02 | Brand ownership + transparency data |
| `GET /brand/:name/family-tree` | $0.03 | Corporate family tree — subsidiaries + brands |
| `GET /alternatives/:category` | $0.02 | Indie alternatives ranked by transparency |
| `GET /transparency-ranking` | $0.05 | All brands ranked by transparency score |

## Quick Start

```bash
git clone https://github.com/Hoya25/buyr-data-api.git
cd buyr-data-api
npm install
cp .env.example .env
# Edit .env — set PAY_TO_ADDRESS to YOUR wallet
npm start
```

## Connect Your Real Data

The API ships with mock data (16 products across 4 categories). To connect Buy'r's real database:

1. Open `data.js`
2. Search for `CONNECT YOUR DATABASE HERE` — there are 7 swap points
3. Replace the mock functions with real DB queries
4. The API endpoints, auth, payment integration, and docs all stay the same

## Revenue Model

- You set the prices (current defaults shown above)
- AI agents pay in USDC on Base via x402 protocol
- Payments go directly to your wallet — no middleman
- x402 facilitator (Coinbase CDP) handles verification + settlement
- 1,000 free transactions/month, then $0.001/transaction

## How NCTR Uses This

NCTR's AI assistant (Wingman) calls this API to enrich shopping recommendations for members:

- "Buy'r data shows [Brand X] is actually owned by [MegaCorp Y]"
- "Here's an indie alternative with an NCTR bounty..."
- Attribution: "Powered by Buy'r" on every enriched recommendation

## Deployment

Deploy anywhere that runs Node.js: Railway, Render, Vercel, AWS, your own server.

### Railway (easiest):
1. Push this repo to your GitHub
2. Go to railway.app → New Project → Deploy from GitHub
3. Add environment variables (from .env.example)
4. Generate a domain
5. You're live

## Tech Stack

- Express.js
- @x402/express middleware (payment protocol)
- USDC settlement on Base (Coinbase L2)
- CDP Facilitator (Coinbase-hosted payment verification)

## Built By

[NCTR Alliance](https://bountyhunter.nctr.live) / [Butterfly Studios](https://butterflystudios.live)

Built with the intent that Buy'r owns and monetizes this API. NCTR asks only for Wingman data access and permission to reference the integration.

## License

MIT — do whatever you want with it.
