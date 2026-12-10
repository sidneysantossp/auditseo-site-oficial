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

DNS and custom domains must stay unchanged until the Worker build, preview, lead delivery, and HTTPS checks are approved. `app.auditseo.com.br` and `api.auditseo.com.br` are outside this migration and must not be modified.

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

1. The Worker `auditseo-site-oficial` is already deployed manually to its isolated `workers.dev` address. In the Cloudflare dashboard, open Workers & Pages, select this Worker, then go to Settings > Builds > Connect.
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

## Runtime secrets for lead delivery

The lead endpoint requires at least one delivery channel configured as a Worker runtime secret:

- `LEAD_WEBHOOK_URL` - receiver webhook URL.
- `LEAD_WEBHOOK_TOKEN` - optional Bearer token for the webhook.
- `RESEND_API_KEY` - Resend API key, as the primary or alternate email channel.
- `LEAD_NOTIFICATION_EMAIL` - notification recipient; default is `contato@auditseo.com.br`.
- `LEAD_FROM_EMAIL` - verified Resend sender; default is `AUDITSEO <contato@auditseo.com.br>`.

Add only the real channels and values used by the operation under Worker Settings > Variables and Secrets. Never commit secrets to Git or put runtime secrets in Workers Builds build variables.

Without a webhook or Resend key, the endpoint keeps the explicit WhatsApp fallback and responds HTTP 503 to otherwise valid submissions. Before declaring delivery operational, run a controlled test with an authorized real destination.

## Production domain activation

After Workers Builds deployment, isolated `workers.dev` verification, HTTP/SEO smoke, runtime secrets, and lead delivery are approved:

1. Merge PR #32 after its final review.
2. Change the Workers Builds watched branch from `infra/cloudflare-workers-main-2026-12-09` to `main`.
3. Attach `auditseo.com.br` and `www.auditseo.com.br` to the Worker.
4. Verify HTTPS, canonical URLs, robots, sitemap, redirects, and forms on both official hostnames.
5. Only after both hostnames respond correctly, remove the old apex and `www` DNS targets.

Do not change DNS as part of the initial Workers Builds setup. Preserve `app.auditseo.com.br` and `api.auditseo.com.br`.
