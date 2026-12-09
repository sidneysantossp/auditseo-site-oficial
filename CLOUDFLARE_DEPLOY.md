# Deploy da AUDITSEO no Cloudflare Workers

A aplicação usa TanStack Start com renderização no servidor e rotas de API. O destino de produção é Cloudflare Workers com Static Assets, usando o adaptador oficial `@cloudflare/vite-plugin`. Não publicar como site estático no Pages: isso deixaria de executar SSR e a API de leads.

## Projeto

- Worker: `auditseo-site-oficial`
- URL de validação inicial planejada: `https://auditseo-site-oficial.sid-websp.workers.dev`
- Domínios de produção planejados: `www.auditseo.com.br` e `auditseo.com.br`
- Configuração: `wrangler.jsonc`
- Entrada customizada SSR: `src/server.ts`
- Build: `npm run build`
- Preview local no runtime Workers: `npm run preview`
- Deploy: `npm run deploy`

O domínio e o DNS permanecem inalterados até que o preview do Worker e o envio de leads sejam validados.

## Preparar ambiente

```bash
npm install
npm run cf-typegen
npm run build
npx wrangler deploy --dry-run
npm run preview
```

Em outra janela, validar as páginas e redirects:

```bash
npm run smoke:launch -- http://127.0.0.1:4173
```

A validação também faz uma chamada inválida ao endpoint `POST /api/leads` para confirmar que a rota está ativa e rejeita dados malformados sem disparar uma notificação.

## Secrets de runtime

O endpoint de leads precisa de pelo menos um canal de entrega configurado:

- `LEAD_WEBHOOK_URL` — URL do webhook receptor.
- `LEAD_WEBHOOK_TOKEN` — token Bearer opcional do webhook.
- `RESEND_API_KEY` — chave da conta Resend, como canal de e-mail alternativo ou principal.
- `LEAD_NOTIFICATION_EMAIL` — destinatário das notificações; por padrão usa `contato@auditseo.com.br`.
- `LEAD_FROM_EMAIL` — remetente validado no Resend; por padrão usa `AUDITSEO <contato@auditseo.com.br>`.

Definir apenas os valores que a operação realmente usa, sem gravar secrets no repositório:

```bash
npx wrangler secret put LEAD_WEBHOOK_URL
npx wrangler secret put LEAD_WEBHOOK_TOKEN
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put LEAD_NOTIFICATION_EMAIL
npx wrangler secret put LEAD_FROM_EMAIL
```

Não configurar valores fictícios. Sem webhook e sem chave Resend, a API mantém o fallback explícito para WhatsApp e responde com indisponibilidade de entrega.

## Publicação

Depois que build, preview, páginas, redirects e um envio real de lead forem aprovados:

```bash
npm run deploy
```

A primeira publicação deve usar o endereço `workers.dev` para validar o Worker isoladamente. Só depois, associar os domínios personalizados no Cloudflare e confirmar HTTPS, canonical, robots, sitemap e formulários no domínio oficial.

## CI

O workflow `.github/workflows/cloudflare-workers-ci.yml` instala dependências, gera os tipos de bindings, compila para Workers, valida o bundle com `wrangler deploy --dry-run` sem publicar, executa o preview local e testa as rotas indexáveis, redirects, 404, robots, sitemap e a validação da API de leads. Ele não publica produção.
