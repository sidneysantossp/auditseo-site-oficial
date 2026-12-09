import "./lib/error-capture";

import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

const legacyRedirects = new Map<string, string>([
  ["/fontes-e-metodos", "/estudos-busca-ia"],
  ["/servicos/seo-local-para-odontologia-em-curitiba", "/consultoria-seo"],
  ["/servicos/seo-para-dermatologistas", "/consultoria-seo"],
  ["/servicos/seo-local-para-clinicas-medicas-em-rio-de-janeiro", "/consultoria-seo"],
]);

// h3 can turn an in-handler throw into a generic HTTP 500 JSON response.
// Preserve the detailed error in the Worker logs and return the site's HTML error page.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(\`h3 swallowed SSR error: \${body}\`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default createServerEntry({
  async fetch(request, options) {
    try {
      const url = new URL(request.url);
      const normalizedPath =
        url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;

      const legacyTarget = legacyRedirects.get(normalizedPath);
      if (legacyTarget) {
        url.pathname = legacyTarget;
        return Response.redirect(url.toString(), 308);
      }

      if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
        url.pathname = normalizedPath;
        return Response.redirect(url.toString(), 308);
      }

      const response = await handler.fetch(request, options);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
});
