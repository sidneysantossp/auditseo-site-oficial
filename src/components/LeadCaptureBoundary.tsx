import { useEffect, useRef, type FormEvent, type ReactNode } from "react";

type AttributionTouch = {
  sourcePath: string;
  referrer?: string;
  utm?: Record<string, string>;
  at: string;
};

type LeadPayload = {
  kind: "consultation" | "diagnostic";
  nome: string;
  empresa?: string;
  email: string;
  whatsapp: string;
  site?: string;
  faturamento?: string;
  clientUrl?: string;
  context?: string;
  discoverySource?: string;
  sourcePath?: string;
  referrer?: string;
  utm?: Record<string, string>;
  firstTouchPath?: string;
  firstTouchReferrer?: string;
  firstTouchUtm?: Record<string, string>;
  firstTouchAt?: string;
};

const FIRST_TOUCH_KEY = "auditseo:first-touch:v1";

function collectUtm(params: URLSearchParams) {
  const utm: Record<string, string> = {};

  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "lead_id", "campaign_id"]) {
    const value = params.get(key);
    if (value) utm[key] = value;
  }

  return Object.keys(utm).length ? utm : undefined;
}

function currentTouch(): AttributionTouch {
  return {
    sourcePath: `${window.location.pathname}${window.location.search}`,
    referrer: document.referrer || undefined,
    utm: collectUtm(new URLSearchParams(window.location.search)),
    at: new Date().toISOString(),
  };
}

function readFirstTouch(): AttributionTouch | undefined {
  try {
    const raw = window.sessionStorage.getItem(FIRST_TOUCH_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as Partial<AttributionTouch>;
    if (!parsed.sourcePath || !parsed.at) return undefined;
    return parsed as AttributionTouch;
  } catch {
    return undefined;
  }
}

function persistFirstTouch() {
  try {
    if (window.sessionStorage.getItem(FIRST_TOUCH_KEY)) return;
    window.sessionStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(currentTouch()));
  } catch {
    // Attribution persistence must never block the site or lead submission.
  }
}

function attribution() {
  const current = currentTouch();
  const first = readFirstTouch();

  return {
    sourcePath: current.sourcePath,
    referrer: current.referrer,
    utm: current.utm,
    firstTouchPath: first?.sourcePath,
    firstTouchReferrer: first?.referrer,
    firstTouchUtm: first?.utm,
    firstTouchAt: first?.at,
  };
}

function buildPayload(form: HTMLFormElement): LeadPayload | null {
  if (form.id === "commercial-service-lead-form") {
    const readInput = (name: string) => form.querySelector<HTMLInputElement>('[name="' + name + '"]')?.value.trim() || "";
    const service = readInput("servico");
    const context = form.querySelector<HTMLTextAreaElement>('textarea[name="context"]')?.value.trim() || "";
    return {
      kind: "consultation",
      nome: readInput("nome"),
      empresa: readInput("empresa") || undefined,
      email: readInput("email"),
      whatsapp: "",
      site: readInput("site"),
      context: [service ? "Serviço de interesse: " + service : "", context].filter(Boolean).join("\n\n") || undefined,
      ...attribution(),
    };
  }

  if (form.closest("#form-contato")) {
    const inputs = Array.from(form.querySelectorAll<HTMLInputElement>("input"));
    const revenue = form.querySelector<HTMLSelectElement>('select[name="faturamento"]')?.value || form.querySelector<HTMLSelectElement>("select")?.value || undefined;

    if (inputs.length < 4) return null;

    return {
      kind: "consultation",
      nome: inputs[0]?.value.trim() || "",
      email: inputs[1]?.value.trim() || "",
      whatsapp: inputs[2]?.value.trim() || "",
      site: inputs[3]?.value.trim() || "",
      faturamento: revenue,
      ...attribution(),
    };
  }

  if (form.closest("#organic-opportunity-scan")) {
    const inputs = Array.from(form.querySelectorAll<HTMLInputElement>("input"));
    const context = form.querySelector<HTMLTextAreaElement>("textarea")?.value.trim();
    const discoverySource = form.querySelector<HTMLSelectElement>('select[name="discoverySource"]')?.value.trim() || undefined;
    const diagnosticText = document.getElementById("diagnostic-result")?.textContent?.replace(/\s+/g, " ").trim();

    if (inputs.length < 5) return null;

    return {
      kind: "diagnostic",
      nome: inputs[0]?.value.trim() || "",
      empresa: inputs[1]?.value.trim() || "",
      whatsapp: inputs[2]?.value.trim() || "",
      email: inputs[3]?.value.trim() || "",
      site: inputs[4]?.value.trim() || "",
      clientUrl: inputs[5]?.value.trim() || undefined,
      discoverySource,
      context: [context, diagnosticText ? `Resumo exibido: ${diagnosticText.slice(0, 3000)}` : ""].filter(Boolean).join("\n\n") || undefined,
      ...attribution(),
    };
  }

  return null;
}

function trackLeadEvent(event: string, payload: LeadPayload, extra: Record<string, unknown> = {}) {
  const detail = {
    event,
    lead_kind: payload.kind,
    source_path: payload.sourcePath || window.location.pathname,
    ...extra,
  };

  const trackedWindow = window as typeof window & { dataLayer?: Array<Record<string, unknown>> };
  trackedWindow.dataLayer = trackedWindow.dataLayer || [];
  trackedWindow.dataLayer.push(detail);
  window.dispatchEvent(new CustomEvent("auditseo:lead", { detail }));
}

function localWhatsappFallback(payload: LeadPayload) {
  const message = [
    "Olá, AUDITSEO. Tentei enviar uma solicitação pelo site e quero continuar pelo WhatsApp.",
    `Nome: ${payload.nome}`,
    payload.empresa ? `Empresa/Agência: ${payload.empresa}` : "",
    `E-mail: ${payload.email}`,
    `WhatsApp: ${payload.whatsapp}`,
    payload.site ? `Site: ${payload.site}` : "",
    payload.faturamento ? `Faturamento: ${payload.faturamento}` : "",
    payload.clientUrl ? `Projeto: ${payload.clientUrl}` : "",
    payload.discoverySource ? `Como conheceu a AUDITSEO: ${payload.discoverySource}` : "",
    payload.firstTouchPath ? `Primeiro touch AUDITSEO: ${payload.firstTouchPath}` : "",
    payload.sourcePath ? `Origem da conversão: ${payload.sourcePath}` : "",
    payload.context ? `Contexto do diagnóstico: ${payload.context.slice(0, 800)}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/5511996384376?text=${encodeURIComponent(message)}`;
}

export default function LeadCaptureBoundary({ children }: { children: ReactNode }) {
  const submittingRef = useRef(false);

  useEffect(() => {
    persistFirstTouch();
  }, []);

  const handleSubmitCapture = async (event: FormEvent<HTMLDivElement>) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;

    const payload = buildPayload(form);
    if (!payload) return;

    event.preventDefault();
    event.stopPropagation();

    if (submittingRef.current) return;
    submittingRef.current = true;

    const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const originalDisabled = submitButton?.disabled;
    if (submitButton) submitButton.disabled = true;

    try {
      trackLeadEvent("auditseo_lead_submit", payload);
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as
        | { success?: boolean; fallbackUrl?: string }
        | null;

      if (response.ok && result?.success) {
        trackLeadEvent("auditseo_lead_success", payload, { delivery: "api" });
        window.location.assign(`/obrigado?origem=${encodeURIComponent(payload.kind)}`);
        return;
      }

      if (result?.fallbackUrl) {
        trackLeadEvent("auditseo_lead_fallback", payload, { delivery: "api_whatsapp" });
        window.location.assign(result.fallbackUrl);
        return;
      }

      trackLeadEvent("auditseo_lead_fallback", payload, { delivery: "local_whatsapp" });
      window.location.assign(localWhatsappFallback(payload));
    } catch (error) {
      console.error("Lead capture failed", error);
      trackLeadEvent("auditseo_lead_error", payload, { delivery: "local_whatsapp" });
      window.location.assign(localWhatsappFallback(payload));
    } finally {
      submittingRef.current = false;
      if (submitButton) submitButton.disabled = originalDisabled ?? false;
    }
  };

  return (
    <div className="contents" onSubmitCapture={handleSubmitCapture}>
      {children}
    </div>
  );
}
