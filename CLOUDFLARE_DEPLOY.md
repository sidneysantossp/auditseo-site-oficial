# AUDITSEO deployment on Cloudflare Workers

The application uses TanStack Start with server-side rendering and API routes. The target is Cloudflare Workers with Static Assets, using `@cloudflare/vite-plugin` 2.x and the official `cf` CLI. The build configuration is `cloudflare.config.ts`; do not use Wrangler for this project.

## Project

- Worker: `auditseo-site-oficial`
- SSR entry point: `src/server.ts` (keeps legacy redirects and error handling)
- Cloudflare configuration: `cloudflare.config.ts`
- Local build: `npm run build` (`content:check` + `cf build`)
- Local Workers runtime preview: `npm run preview`
- Deploy: `npm run deploy` (`content:check` + `cf deploy`)
- Expected isolated test URL after first deploy: `https://auditseo-site-oficial.sid-websp.workers.dev`
- Planned production domains: `auditseo.com.br` and `www.auditseo.com.br`

DNS and custom domains must stay unchanged until the build, preview, lead delivery and HTTPS checks are approved. `app.auditseo.com.br` and `api.auditseo.com.br` are outside this migration.

## Requirements and local validation

The `cf` CLI requires Node.js 24.22.0 or newer.

```bash
npm ci
npm run build
npx cf deploy --prebuilt --dry-run
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

In another terminal:

```bash
npm run smoke:launch -- http://127.0.0.1:4173
```

The workflow also posts intentionally invalid data to `POST /api/leads` and expects HTTP 422. This verifies the route and input validation; it does not submit a valid lead or verify email/webhook delivery.

## Runtime secrets for lead delivery

The lead endpoint requires at least one delivery channel configured as a Worker secret:

- `LEAD_WEBHOOK_URL` - receiver webhook URL.
- `LEAD_WEBHOOK_TOKEN` - optional Bearer token for the webhook.
- `RESEND_API_KEY` - Resend API key, as the primary or alternate email channel.
- `LEAD_NOTIFICATION_EMAIL` - notification recipient; default is `contato@auditseo.com.br`.
- `LEAD_FROM_EMAIL` - verified Resend sender; default is `AUDITSEO <contato@auditseo.com.br>`.

With the values available only in the current shell environment, add each secret individually (the command creates a new Worker version):

```bash
npx cf workers secrets update LEAD_WEBHOOK_URL --worker auditseo-site-oficial --text "$LEAD_WEBHOOK_URL"
npx cf workers secrets update LEAD_WEBHOOK_TOKEN --worker auditseo-site-oficial --text "$LEAD_WEBHOOK_TOKEN"
npx cf workers secrets update RESEND_API_KEY --worker auditseo-site-oficial --text "$RESEND_API_KEY"
npx cf workers secrets update LEAD_NOTIFICATION_EMAIL --worker auditseo-site-oficial --text "$LEAD_NOTIFICATION_EMAIL"
npx cf workers secrets update LEAD_FROM_EMAIL --worker auditseo-site-oficial --text "$LEAD_FROM_EMAIL"
```

Only add the real channels and values used by the operation. Never commit secrets to Git. Without a webhook or Resend key, the endpoint keeps the explicit WhatsApp fallback and responds HTTP 503 to otherwise valid submissions. Before declaring delivery operational, run a controlled test with an authorized real destination.

## Production publication and domain activation

After approving the build, preview, HTTP/SEO smoke, and the secret configuration:

```bash
npm run deploy
```

Validate first on `workers.dev`. Only after that, attach `auditseo.com.br` and `www.auditseo.com.br` to the Worker. Then verify certificate/HTTPS, canonical, robots, sitemap, redirects, and forms on the official domain. Remove the previous DNS records only after the new Worker responds correctly on both hostnames.

## CI

`.github/workflows/cloudflare-workers-ci.yml` uses Node 24.22.0, `npm ci`, content validators, `cf build`, `cf deploy --prebuilt --dry-run`, a local Workers runtime preview, and HTTP/SEO smoke tests with negative validation for `/api/leads`. The workflow does not publish production or change DNS.