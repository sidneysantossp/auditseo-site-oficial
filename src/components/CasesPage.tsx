import Header from "./Header";
import SiteFooter from "./SiteFooter";
import ProvaEmDados from "./ProvaEmDados";

const routeByNav: Record<string, string> = {
  inicio: "/",
  signal: "/metodo-signal",
  solucoes: "/solucoes",
  conteudo: "/blog",
  diagnostico: "/diagnostico",
  parceria: "/parceria",
  "geo-ia": "/geo-ia",
};

function navigateTo(sectionId: string) {
  if (typeof window === "undefined") return;
  window.location.assign(routeByNav[sectionId] || "/");
}

export default function CasesPage() {
  return (
    <div className="min-h-screen bg-[#11100f] text-[#f8f8f8]">
      <Header onNavClick={navigateTo} activeSection="" />
      <main>
        <section className="relative overflow-hidden px-6 pb-16 pt-[132px] md:pb-24 md:pt-[160px] xl:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(178,132,83,0.18),transparent_34%)]" />
          <div className="relative mx-auto max-w-[1240px]">
            <span className="inline-flex rounded-full border border-[#b28453]/38 bg-[#b28453]/10 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#b28453]">
              CASES · EVIDÊNCIA EM OPERAÇÃO
            </span>
            <h1 className="mt-7 max-w-5xl font-display text-[46px] font-bold leading-[1.04] tracking-[-0.045em] sm:text-[60px] md:text-[76px]">
              Estratégia de busca demonstrada na prática.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-[1.8] text-[#e0d3c3] md:text-xl">
              Estudos que registram contexto, ponto de partida, decisões, intervenções e evidências. Cada case precisa deixar claro o que foi observado — e o que ainda não pode ser concluído.
            </p>
          </div>
        </section>

        <ProvaEmDados id="prova-em-dados" />

      </main>
      <SiteFooter onNavigate={navigateTo} />
    </div>
  );
}
