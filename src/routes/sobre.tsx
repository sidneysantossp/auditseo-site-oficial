import { createFileRoute } from "@tanstack/react-router";
import AboutAuditseoPage from "@/components/AboutAuditseoPage";
import { createSeoHead } from "@/lib/seo";

const url = "https://www.auditseo.com.br/sobre";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    ...createSeoHead({
      path: "/sobre",
      title: "Quem Somos | AUDITSEO — Search Intelligence",
      description:
        "Conheça a AUDITSEO: consultoria de Search Intelligence fundada por Sidney Santos, com atuação a partir de São Paulo, atendimento nacional, método e pesquisa pública.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": `${url}#webpage`,
              url,
              name: "Quem Somos — AUDITSEO",
              mainEntity: { "@id": "https://www.auditseo.com.br/#organization" },
              isPartOf: { "@id": "https://www.auditseo.com.br/#website" },
            },
            {
              "@type": "Organization",
              "@id": "https://www.auditseo.com.br/#organization",
              name: "AUDITSEO",
              url: "https://www.auditseo.com.br/",
              email: "contato@auditseo.com.br",
              logo: {
                "@type": "ImageObject",
                url: "https://www.auditseo.com.br/auditseo-logo.png",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                telephone: "+55 11 99638-4376",
                availableLanguage: "pt-BR",
                areaServed: "BR",
              },
              location: {
                "@type": "Place",
                name: "São Paulo, SP, Brasil",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "São Paulo",
                  addressRegion: "SP",
                  addressCountry: "BR",
                },
              },
              areaServed: [
                {
                  "@type": "City",
                  name: "São Paulo",
                },
                {
                  "@type": "Country",
                  name: "Brasil",
                },
              ],
              founder: { "@id": "https://www.auditseo.com.br/autor/sidney-santos#person" },
              knowsAbout: [
                "Search Intelligence",
                "SEO técnico",
                "Generative Engine Optimization (GEO)",
                "Search AI",
                "Autoridade de entidade",
                "Arquitetura de conteúdo por intenção",
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: AboutAuditseoPage,
});
