# AUDITSEO deployment on Cloudflare Workers

The application uses TanStack Start with server-side rendering and API routes. The target is Cloudflare Workers with Static Assets, using `@cloudflare/vite-plugin` 2.x and the official Cloudflare CLI `cf`.

**Build and deployment are managed by Cloudflare Workers Builds. GitHub is used only as the source-code repository; this project does not depend on GitHub Actions. Do not use Wrangler, Vercel, or a second CI provider for this project.**

## Project

- Worker: `auditseo-site-oficial`
- SSR entry point: `src/server.ts`
- Cloudflare project configuration: `cloudflare.config.ts`
- Local build: `npm run build` (`content:check` + `cf build`)
- Local Workers runtime preview: `npm run preview`
- Local deploy: `npm run deploy`
- Isolated test URL: `https://auditseo-site-oficial.sid-websp.workers.dev`
- Planned production domains: `auditseo.com.br` and `www.auditseo.com.br`

The isolated Worker is deployed and the latest build/HTTP-SEO smoke checks passed. Production DNS and custom domains remain unchanged until lead delivery and the coordinated domain cutover are approved. `app.auditseo.com.br` and `api.auditseo.com.br` are outside this migration and must not be modified.

## Workers Builds configuration

Configure the repository connection and build settings in Cloudflare Workers Builds (Workers & Pages > the Worker > Settings > Builds), or through the Cloudflare Builds API.

| Setting | Initial validation value |
| --- | --- |
| Git repository | `sidneysantossp/auditseo-site-oficial` |
| Initial watched branch | `infra/cloudflare-workers-main-2026-12-09` |
| Final production branch | `main` (switch after PR #32 is merged) |
| Root directory | `/` |
| Build command | `npm run build` |
| Deploy command | `npx cf deploy --prebuilt` |
| Build caching | Enabled |
| Preview builds | Disabled initially |
| Node.js | `24.22.0` (pinned by `.nvmrc`) |
| npm | `11.12.1` (pinned by `packageManager` in `package.json`) |

Workers Builds installs dependencies automatically from the repository lockfile. The build command runs the content validators and `cf build`. The deploy command reuses the generated Cloudflare Build Output through `--prebuilt`, avoiding a second build.

The initial watched branch must remain the migration branch while PR #32 is open. Do not point Workers Builds at `main` yet: the current `main` branch does not contain this migration. After PR #32 is merged, change the watched branch to `main`.

### One-time Git connection

1. The Worker `auditseo-site-oficial` is deployed to its isolated `workers.dev` address. In the Cloudflare dashboard, open Workers & Pages, select this Worker, then go to Settings > Builds > Connect.
2. Authorize the Cloudflare Workers and Pages GitHub App for the `sidneysantossp` account. In GitHub App repository access, choose **Only select repositories** and grant access only to `auditseo-site-oficial`. Return to Cloudflare and select that repository.
3. Set the initial watched branch to `infra/cloudflare-workers-main-2026-12-09`, confirm the Worker name matches `cloudflare.config.ts`, and apply the settings above.
4. In Worker Settings > Builds > API token, create a dedicated Build Token for `auditseo-site-oficial`. Do not reuse the existing `canticosccb build token`; it belongs to another project.
5. Keep Preview builds disabled for the initial setup. Do not attach the public domains at this stage.

The Cloudflare CLI login (`cf auth login`) and the GitHub App authorization are separate credentials and separate steps. The local CLI login is already complete.

Workers Builds stores the Git connection and CI commands in Cloudflare, separately from `cloudflare.config.ts`. The latter remains the source of truth for the Worker name, entry point, compatibility date, bindings, assets, and runtime configuration.

## Local validation

The `cf` CLI requires Node.js 24.22.0 or newer. The repository pins the build environment versions in `.nvmrc` and `package.json`. Workers Builds supports `.nvmrc` and the `packageManager` field.

Run:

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

The smoke suite checks public pages, redirects, canonical URLs, robots, sitemap, legal pages, and 404 behavior. The negative lead-validation check posts intentionally invalid data to `POST /api/leads` and expects HTTP 422. This does not submit a real lead or verify email/webhook delivery.

## Runtime secrets and variables for lead delivery

The lead endpoint requires at least one delivery channel:

**Worker Secrets**

- `LEAD_WEBHOOK_URL` - authorized receiver webhook URL.
- `LEAD_WEBHOOK_TOKEN` - optional Bearer token for the webhook.
- `RESEND_API_KEY` - Resend API key, as the primary or alternate email channel.

**Worker Variables (non-secret configuration)**

- `LEAD_NOTIFICATION_EMAIL` - notification recipient; defaults to `contato@auditseo.com.br`.
- `LEAD_FROM_EMAIL` - verified Resend sender; defaults to `AUDITSEO <contato@auditseo.com.br>`.

Add only the real channels and values used by the operation under Worker Settings > Variables and Secrets. Never commit secret values to Git or put runtime secrets in Workers Builds build variables. Do not paste credentials into the PR or repository.

Without `LEAD_WEBHOOK_URL` or `RESEND_API_KEY`, the endpoint returns HTTP 503 with the explicit WhatsApp fallback for otherwise valid submissions. The current isolated Worker has no delivery secret bindings or plain-text runtime variables; a synthetic valid-payload probe confirmed the expected HTTP 503 fallback. Delivery is **not operationally verified**. Before declaring delivery operational, configure an authorized destination and run a controlled test with that real destination.

## DNS, CAA, and production domain activation

Cloudflare Workers **Custom Domains** create the DNS record and issue the required certificate when attached. Cloudflare documents an important constraint: a Custom Domain cannot be created on a hostname that already has an existing CNAME record. See https://developers.cloudflare.com/workers/configuration/routing/custom-domains/.

The current DNS inventory was read without making changes:

- `auditseo.com.br` currently has a CNAME to the existing Vercel DNS target.
- `www.auditseo.com.br` currently has a CNAME to the same Vercel DNS target.
- `app.auditseo.com.br` has a separate CNAME and is outside this migration.
- `api.auditseo.com.br` remains an A record to its existing server and is outside this migration.

A public DNS-over-HTTPS CAA lookup showed the apex currently permits Cloudflare's primary certificate authorities: `letsencrypt.org`, `pki.goog; cansignhttpexchanges=yes`, and `ssl.com` for both `issue` and `issuewild`. An additional manually stored CAA record has a malformed/duplicated value; review and clean it up only as a separately authorized DNS change. The current public answer also contains valid CAA authorizations, so the malformed extra record alone does not prove certificate issuance is blocked. Refer to Cloudflare's current [Certificate Authorities](https://developers.cloudflare.com/ssl/reference/certificate-authorities/) and [CAA records](https://developers.cloudflare.com/ssl/edge-certificates/caa-records/) guidance.

After Workers Builds deployment, isolated `workers.dev` verification, HTTP/SEO smoke, runtime secrets, lead delivery, and explicit cutover approval:

1. Merge PR #32 after its final review.
2. Change the Workers Builds watched branch from `infra/cloudflare-workers-main-2026-12-09` to `main`.
3. Agree on a production cutover window and re-check the DNS records immediately before acting.
4. For each hostname (`auditseo.com.br`, then `www.auditseo.com.br`), remove/replace the existing Vercel CNAME as required by the Custom Domain flow, then add the matching Worker Custom Domain. Cloudflare will create the corresponding DNS record and certificate. Do not attempt to attach the Custom Domain while the old CNAME is still present.
5. Validate HTTPS, canonical URLs, redirects, robots, sitemap, and forms immediately on that hostname before proceeding to the next.
6. Preserve `app.auditseo.com.br` and `api.auditseo.com.br` unchanged.

The apex and `www` CNAME changes are a coordinated production cutover, not part of the initial Workers Builds setup. Do not perform them without explicit authorization. The Workers Custom Domains feature creates its own DNS records; do not plan to leave the old Vercel CNAME in place and delete it only after attaching the Worker.
