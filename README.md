<img src="public/logo.svg" alt="" width="48" height="48">

# qrpop

Paste a link, get a QR code. No account needed. Live at https://qrpop.vercel.app

- Each link gets a short URL (`/abc123XYZ_`) and a QR that points to it.
- A QR stays active as long as people scan it. After 90 days with no scans it switches off.
- Generating the same link again switches the same QR back on, so printed codes keep working.

## API

No key needed. Limited to 10 requests per minute per IP.

```bash
# Create (or revive) a QR
curl -X POST https://qrpop.vercel.app/api/qr -d '{"url":"https://example.com"}'
# {"id":"...","url":"https://example.com/","short":"https://qrpop.vercel.app/...","qr":"https://qrpop.vercel.app/api/qr/...","expiresIn":"..."}

# QR image (SVG)
curl https://qrpop.vercel.app/api/qr/<id>

# How many links have been turned into QR codes
curl https://qrpop.vercel.app/api/stats
```

## Run locally

Needs an Upstash Redis database (free tier is enough).

```bash
cp .env.example .env.local   # fill in UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
npm install
npm run dev
npm test
```

## Deploy on Vercel

1. Import this repo in Vercel and name the project `qrpop`.
2. Add Upstash Redis from the Vercel Marketplace. The app reads `QRPOP_KV_REST_API_URL` / `QRPOP_KV_REST_API_TOKEN` (integration prefix `QRPOP`), or the unprefixed `KV_REST_API_*` names.
3. Deploy.

Design tokens and rules live in [DESIGN.md](DESIGN.md).

## License

MIT
