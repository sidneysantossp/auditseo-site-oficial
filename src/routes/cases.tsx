import { createFileRoute } from "@tanstack/react-router";
import CasesPage from "@/components/CasesPage";
import { createSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/cases")({
  head: () =>
    createSeoHead({
      path: "/cases",
      title: "Cases de Search Intelligence, SEO e Search AI | AUDITSEO",
      description:
        "Cases públicos da AUDITSEO com contexto, baseline, decisões, intervenções e evidências. Conheça o Case Study #001 sobre a construção de autoridade da própria AUDITSEO.",
    }),
  component: CasesPage,
});
