import { createFileRoute } from "@tanstack/react-router";
import App from "@/App";
import { createSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/parceria")({
  head: () =>
    createSeoHead({
      path: "/parceria",
      title: "SEO White-Label para Agências | AUDITSEO",
      description:
        "Sua agência vende SEO. A AUDITSEO executa nos bastidores com operação especializada, entregas white-label e transparência nos dados.",
      robots: "noindex,follow",
    }),
  component: App,
});
