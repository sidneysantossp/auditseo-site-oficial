import { ArrowRight, BookOpen, CheckCircle2, MapPin, Target, UserRound } from "lucide-react";
import Header from "./Header";
import SiteFooter from "./SiteFooter";
import StructureGallery from "./StructureGallery";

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

const principles = [
  {
    title: "Diagnóstico antes da prescrição",
    text: "Primeiro localizamos o que limita a presença da empresa. Só depois definimos quais disciplinas e ações fazem sentido.",
  },
  {
    title: "Evidência antes da narrativa",
    text: "Separar o que foi observado, o que é hipótese e o que é recomendação faz parte da responsabilidade técnica.",
  },
  {
    title: "Mensuração antes da atribuição",
    text: "Mudanças precisam de contexto, ponto de partida e janela de validação. Um resultado isolado não prova causalidade.",
  },
  {
    title: "SEO e Search AI no mesmo sistema",
    text: "A forma de descobrir informação muda, mas intenção, rastreamento, conteúdo, entidade e confiança continuam conectados.",
  },
];

export default function AboutAuditseoPage() {
  return (
    <div className="min-h-screen bg-[#11100f] text-[#f8f8f8]">
      <Header onNavClick={navigateTo} activeSection="" />
      <main>
        <section className="relative overflow-hidden px-6 pb-20 pt-[132px] md:pb-28 md:pt-[160px] xl:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(178,132,83,0.16),transparent_34%)]" />
          <div className="relative mx-auto max-w-[1240px]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">
              QUEM SOMOS
            </span>
            <h1 className="mt-6 max-w-5xl font-display text-[48px] font-bold leading-[1.02] tracking-[-0.045em] sm:text-[62px] md:text-[76px]">
              Somos a AUDITSEO.
            </h1>
            <p className="mt-8 max-w-4xl text-lg leading-[1.78] text-[#e0d3c3] md:text-xl">
              A AUDITSEO é uma consultoria de Search Intelligence. Nosso trabalho conecta SEO,
              GEO e Search AI, autoridade de entidade, conteúdo e mensuração para ajudar empresas
              a entender como são encontradas, compreendidas, validadas e consideradas — e o que
              precisa mudar para fortalecer essa presença.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="/autor/sidney-santos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#b28453] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#e0d3c3] hover:text-[#11100f]"
              >
                Conhecer quem está à frente <ArrowRight size={15} />
              </a>
              <a
                href="/metodo-signal"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#b28453]/38 px-7 py-4 text-sm font-bold transition-colors hover:border-[#b28453] hover:text-[#b28453]"
              >
                Conhecer nosso método
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[#e0d3c3] px-6 py-20 text-[#11100f] md:py-28 xl:px-12">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c613c]">
                NOSSA IDENTIDADE
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] md:text-5xl">
                Uma consultoria dedicada a entender a busca como um sistema.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-[1.82] text-[#2a2927]/78 md:text-lg">
              <p>
                Uma empresa pode ter um bom produto e ainda assim não ser encontrada para as
                pesquisas certas. Pode aparecer no Google, mas não deixar claro o que faz. Pode
                publicar conteúdo e continuar sem sinais suficientes de autoridade. Também pode
                ser pouco compreendida nas novas experiências de busca com IA.
              </p>
              <p>
                A AUDITSEO existe para investigar essas lacunas antes de recomendar ações. Em vez
                de começar por uma lista fixa de tarefas, conectamos dados, intenção, conteúdo,
                estrutura técnica, entidade e fontes de confiança para entender o cenário real.
              </p>
              <p>
                A atuação parte de São Paulo, SP, com atendimento a empresas em todo o Brasil.
              </p>
            </div>
          </div>
        </section>

        <StructureGallery />

        <section className="px-6 py-20 md:py-28 xl:px-12">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">
                NOSSA TRAJETÓRIA
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl">
                Experiência em busca que se transforma em direção estratégica.
              </h2>
              <p className="mt-6 text-base leading-[1.8] text-[#f8f8f8]/68">
                Sidney Santos atua no mercado de busca desde 2009 e é o fundador da AUDITSEO.
                Essa trajetória está na base da consultoria e de sua abordagem: investigar,
                documentar, priorizar e acompanhar — sem confundir hipótese com resultado.
              </p>
              <a
                href="/autor/sidney-santos"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#b28453] transition-colors hover:text-[#e0d3c3]"
              >
                Conhecer a trajetória do fundador <ArrowRight size={15} />
              </a>
            </div>
            <div className="rounded-[28px] border border-[#b28453]/22 bg-[#171614] p-8 md:p-10">
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#b28453]/45 bg-[#b28453]/10">
                  <UserRound size={27} className="text-[#e0d3c3]" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#b28453]">
                    FUNDADOR
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold">Sidney Santos</h3>
                  <p className="mt-1 text-sm text-[#f8f8f8]/58">
                    SEO · Search AI · Search Intelligence
                  </p>
                </div>
              </div>
              <div className="mt-7 h-px bg-[#b28453]/20" />
              <p className="mt-7 text-base leading-[1.8] text-[#f8f8f8]/70">
                Sidney responde publicamente pela metodologia e pelo conteúdo técnico da
                consultoria. Sua página reúne a apresentação profissional, as áreas de atuação e
                os critérios que orientam o trabalho.
              </p>
              <a
                href="/autor/sidney-santos"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#b28453]/38 px-6 py-3 text-sm font-bold transition-colors hover:border-[#b28453] hover:text-[#e0d3c3]"
              >
                Ver perfil completo <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[#e0d3c3] px-6 py-20 text-[#11100f] md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c613c]">
                  O QUE NOS ORIENTA
                </span>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl">
                  Princípios que valem também quando a resposta não é a esperada.
                </h2>
              </div>
              <div className="space-y-4">
                {principles.map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-[18px] border border-[#11100f]/10 bg-[#f4eee5] p-5"
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#8c613c]" />
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-[1.72] text-[#2a2927]/74">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-4xl">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">
                CONHECIMENTO ABERTO
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl">
                Pesquisa pública também faz parte de quem somos.
              </h2>
              <p className="mt-6 max-w-3xl text-base leading-[1.8] text-[#f8f8f8]/68">
                Publicamos estudos, benchmarks, datasets, protocolos e limitações para que o
                raciocínio possa ser examinado. Preferimos mostrar a origem de uma conclusão e
                os limites da amostra a transformar observações em promessas.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <article className="rounded-[24px] border border-[#b28453]/20 bg-[#171614] p-8">
                <BookOpen size={21} className="text-[#b28453]" />
                <h3 className="mt-5 font-display text-2xl font-bold">AUDITSEO Research</h3>
                <p className="mt-4 text-sm leading-[1.75] text-[#f8f8f8]/66">
                  Hub de estudos com pesquisas, benchmarks, fontes, datasets e notas metodológicas.
                </p>
                <a
                  href="/estudos-busca-ia"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#b28453]"
                >
                  Explorar pesquisas <ArrowRight size={14} />
                </a>
              </article>
              <article className="rounded-[24px] border border-[#b28453]/20 bg-[#171614] p-8">
                <Target size={21} className="text-[#b28453]" />
                <h3 className="mt-5 font-display text-2xl font-bold">Método S.I.G.N.A.L.</h3>
                <p className="mt-4 text-sm leading-[1.75] text-[#f8f8f8]/66">
                  Estrutura de diagnóstico, mapeamento de intenção, prontidão para Search AI,
                  autoridade, roadmap e aprendizado por ciclos.
                </p>
                <a
                  href="/metodo-signal"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#b28453]"
                >
                  Conhecer o método <ArrowRight size={14} />
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[#e0d3c3] px-6 py-20 text-[#11100f] md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1040px] rounded-[30px] bg-[#11100f] p-8 text-[#f8f8f8] md:p-12">
            <div className="flex items-center gap-3 text-[#b28453]">
              <MapPin size={18} />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                SÃO PAULO · ATENDIMENTO NACIONAL
              </span>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.08] md:text-5xl">
              Conheça nosso trabalho a partir do desafio da sua empresa.
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-[1.75] text-[#f8f8f8]/68">
              A conversa começa entendendo o contexto, não empurrando um pacote pronto. O
              diagnóstico ajuda a classificar o cenário e identificar a direção mais adequada.
            </p>
            <a
              href="/diagnostico"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#b28453] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#e0d3c3] hover:text-[#11100f]"
            >
              Iniciar avaliação estratégica <ArrowRight size={15} />
            </a>
          </div>
        </section>
          <section
            aria-labelledby="office-location-title"
            className="bg-[#11100f] px-6 pb-20 pt-8 md:pb-28 xl:px-12"
          >
            <div className="mx-auto max-w-[1240px]">
              <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
                <div>
                  <div className="flex items-center gap-3 text-[#b28453]">
                    <MapPin size={18} />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                      NOSSA LOCALIZAÇÃO
                    </span>
                  </div>
                  <h2
                    id="office-location-title"
                    className="mt-5 max-w-xl font-display text-4xl font-bold leading-[1.08] md:text-5xl"
                  >
                    Nossa base em São Paulo.
                  </h2>
                  <p className="mt-5 max-w-lg text-base leading-[1.75] text-[#f8f8f8]/68">
                    A AUDITSEO está na Vila Congonhas, com atendimento a empresas em todo o Brasil.
                  </p>
                  <address className="mt-6 not-italic text-sm leading-[1.75] text-[#e0d3c3]">
                    R. Baronesa de Bela Vista, 411 — Sala 11
                    <br />
                    Vila Congonhas · São Paulo — SP
                    <br />
                    CEP 04612-002
                  </address>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Auditseo&query_place_id=ChIJ05XYeg5bzpQRM02RBq7aRoM"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#b28453]/40 px-6 py-3 text-sm font-bold text-[#e0d3c3] transition-colors hover:border-[#b28453] hover:text-[#b28453]"
                  >
                    Abrir no Google Maps <ArrowRight size={14} />
                  </a>
                </div>
                <div className="overflow-hidden rounded-[24px] border border-[#b28453]/25 bg-[#171614] shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
                  <iframe
                    title="Localização da AUDITSEO no Google Maps — Rua Baronesa de Bela Vista, 411, sala 11, São Paulo"
                    src="https://maps.google.com/maps?hl=pt-BR&q=place_id%3AChIJ05XYeg5bzpQRM02RBq7aRoM&z=20&output=embed"
                    width="100%"
                    height="420"
                    style={{ border: 0, display: "block" }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </section>
      </main>
      <SiteFooter onNavigate={navigateTo} />
    </div>
  );
}
