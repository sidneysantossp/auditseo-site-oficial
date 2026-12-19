import { createFileRoute } from "@tanstack/react-router";
import App from "@/App";
import { createSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/cases")({
  head: () =>
    createSeoHead({
      path: "/cases",
      title: "Cases de SEO e Search Intelligence | AUDITSEO",
      description:
        "Conheça projetos atendidos pela AUDITSEO, os desafios de cada negócio, os objetivos definidos e as evidências acompanhadas na busca orgânica.",
    }),
  component: App,
});
