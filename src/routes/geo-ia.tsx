import { createFileRoute } from "@tanstack/react-router";
import CompanyGeoIaPageV2 from "@/components/CompanyGeoIaPageV2";
import { createSeoHead } from "@/lib/seo";
import { geoIaFaqs } from "@/components/CompanyGeoIaPageV2";

export const Route = createFileRoute("/geo-ia")({
  head: () => {
    const base = createSeoHead({
      path: "/geo-ia",
      title: "Consultoria GEO e SEO para IA: ChatGPT e AI Overviews | AUDITSEO",
      description:
        "Sua empresa aparece quando alguém pergunta ao ChatGPT ou ao Google? Consultoria GEO e SEO para IA para ser citada nas respostas de busca generativa.",
    });
    const geoGraph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": "https://www.auditseo.com.br/geo-ia#service",
          name: "Consultoria GEO e SEO para IA",
          serviceType: "Consultoria GEO e SEO para IA",
          description: "Auditoria e consultoria para avaliar presença, representação da marca, conteúdo, fontes e citações em experiências de busca generativa.",
          provider: { "@id": "https://www.auditseo.com.br/#organization" },
          areaServed: { "@type": "Country", name: "Brasil" },
          url: "https://www.auditseo.com.br/geo-ia",
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.auditseo.com.br/geo-ia#faq",
          mainEntity: geoIaFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ],
    };
    return {
      ...base,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(geoGraph) }],
    };
  },
  component: CompanyGeoIaPageV2,
});
