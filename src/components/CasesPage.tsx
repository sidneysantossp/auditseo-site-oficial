import { ArrowRight, FileText } from "lucide-react";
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

        <section className="px-6 pb-20 md:pb-28 xl:px-12">
          <div className="mx-auto max-w-[1240px]">
            <article className="overflow-hidden rounded-[28px] border border-[#b28453]/24 bg-[#171614] shadow-[0_24px_80px_rgba(0,0,0,0.24)]">
              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                <div className="flex min-h-[280px] flex-col justify-between bg-[radial-gradient(circle_at_70%_28%,rgba(178,132,83,0.24),transparent_42%),linear-gradient(145deg,#24201b,#11100f)] p-8 md:min-h-[360px] md:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-[#b28453]/45 bg-[#b28453]/10 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d7a45f]">
                      CASE STUDY #001
                    </span>
                    <span className="rounded-full border border-white/15 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white/55">
                      ESTUDO EM ANDAMENTO
                    </span>
                  </div>
                  <div className="mt-12">
                    <FileText size={34} strokeWidth={1.4} className="text-[#b28453]" />
                    <p className="mt-5 max-w-sm font-display text-3xl font-bold leading-tight text-[#f8f8f8] md:text-4xl">
                      AUDITSEO como laboratório de Search Intelligence.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-8 md:p-12">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">
                    AUTORIDADE · SEO · SEARCH AI
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] md:text-4xl">
                    Construindo a autoridade da AUDITSEO do zero — com o próprio site como prova.
                  </h2>
                  <p className="mt-6 text-sm leading-[1.85] text-[#f8f8f8]/68 md:text-base">
                    O estudo acompanha a aplicação da metodologia no próprio site da AUDITSEO: baseline registrado, hipóteses, mudanças técnicas e editoriais, sinais de Google e Search AI e critérios para interpretar os resultados sem atribuir causalidade indevida.
                  </p>
                  <a
                    href="/case-study/auditseo-search-intelligence"
                    className="group mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-[#b28453]/55 px-6 py-3.5 text-sm font-bold text-[#f1cf9c] transition hover:border-[#e6b66f] hover:bg-[#b28453]/10"
                  >
                    Abrir Case Study #001
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </article>

            <p className="mt-8 max-w-3xl text-xs leading-[1.8] text-[#f8f8f8]/45">
              Novos cases serão publicados quando houver escopo, autorização e evidências suficientes para apresentar o trabalho com contexto e transparência.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter onNavigate={navigateTo} />
    </div>
  );
}
