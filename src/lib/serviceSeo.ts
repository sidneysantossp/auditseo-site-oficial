import type { ServicePageData } from "@/content/services";
import { createSeoHead } from "./seo";

export function createServiceHead(data: ServicePageData) {
  const base = createSeoHead({
    path: data.slug,
    title: data.metaTitle,
    description: data.metaDescription,
  });
  const url = \`https://www.auditseo.com.br\${data.slug}\`;
  const isLocalService = data.slug === "/seo-sao-paulo";

  const serviceNode = {
    "@type": "Service",
    "@id": \`\${url}#service\`,
    name: data.name,
    description: data.directAnswer,
    serviceType: data.name,
    areaServed: data.serviceAreas?.length
      ? data.serviceAreas.map((area) => ({ "@type": area.type, name: area.name }))
      : { "@type": "Country", name: "Brasil" },
    provider: {
      "@id": isLocalService
        ? "https://www.auditseo.com.br/#professional-service"
        : "https://www.auditseo.com.br/#organization",
    },
    mainEntityOfPage: { "@id": \`\${url}#webpage\` },
  };

  const faqNode = {
    "@type": "FAQPage",
    "@id": \`\${url}#faq\`,
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const professionalServiceNode = {
    "@type": "ProfessionalService",
    "@id": "https://www.auditseo.com.br/#professional-service",
    name: "AUDITSEO",
    url: "https://www.auditseo.com.br/",
    telephone: "+55 11 99638-4376",
    email: "contato@auditseo.com.br",
    areaServed: [
      { "@type": "City", name: "São Paulo" },
      { "@type": "Country", name: "Brasil" },
    ],
    sameAs: ["https://linkedin.com/company/auditseo"],
  };

  return {
    ...base,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": \`\${url}#webpage\`,
              url,
              name: data.metaTitle,
              description: data.metaDescription,
              isPartOf: {
                "@type": "WebSite",
                "@id": "https://www.auditseo.com.br/#website",
                url: "https://www.auditseo.com.br/",
                name: "AUDITSEO",
              },
              about: { "@id": \`\${url}#service\` },
            },
            serviceNode,
            faqNode,
            ...(isLocalService ? [professionalServiceNode] : []),
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "AUDITSEO", item: "https://www.auditseo.com.br/" },
            { "@type": "ListItem", position: 2, name: "Serviços", item: "https://www.auditseo.com.br/" },
            { "@type": "ListItem", position: 3, name: data.name, item: url },
          ],
        }),
      },
    ],
  };
}
