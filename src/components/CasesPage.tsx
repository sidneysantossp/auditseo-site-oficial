import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  FileText,
  MessageCircle,
  Search,
  ShieldCheck,
  Target,
} from "lucide-react";
import SiteFooter from "./SiteFooter";

interface CasesPageProps {
  onNavigate: (targetId: string) => void;
}

const whatsappHref =
  "https://wa.me/5511996384376?text=Ol%C3%A1%2C%20Sidney!%20Conheci%20os%20cases%20da%20AUDITSEO%20e%20gostaria%20de%20conversar%20sobre%20o%20potencial%20org%C3%A2nico%20do%20meu%20neg%C3%B3cio.";

const cases = [
  {
    number: "01",
    sector: "Saúde · Psiquiatria",
    title: "Quando a reputação não se traduzia em descoberta",
    image: "/media/cases/case-01-psiquiatria-gsc.png",
    alt: "Evolução de cliques e impressões no Google Search Console de um projeto de psiquiatria, entre dezembro de 2025 e dezembro de 2026.",
    period: "Início do projeto: janeiro de 2026",
    context:
      "Uma clínica com boa reputação tinha presença limitada nas buscas de pessoas que procuravam atendimento. A chegada de novos pacientes dependia principalmente de indicações.",
    objective:
      "Ampliar a descoberta local por pessoas que procuram atendimento em saúde mental e criar mais oportunidades de agendamento a partir da busca orgânica.",
    evidence: "Recorte de evolução de cliques e impressões acompanhado no Google Search Console.",
  },
  {
    number: "02",
    sector: "Saúde · Pediatria particular",
    title: "Quando a busca local colocava outros nomes à frente",
    image: "/media/cases/case-02-pediatria-gsc.png",
    alt: "Evolução de cliques e impressões no Google Search Console de um projeto de pediatria particular, entre dezembro de 2025 e dezembro de 2026.",
    period: "Início do projeto: fevereiro de 2026",
    context:
      "Um consultório particular disputava atenção em um mercado local no qual famílias encontravam outros profissionais antes de chegar à clínica.",
    objective:
      "Fortalecer a presença do consultório nas buscas relevantes da região e ampliar as oportunidades de contato direto para atendimento particular.",
    evidence: "Recorte de evolução de cliques e impressões acompanhado no Google Search Console.",
  },
  {
    number: "03",
    sector: "E-commerce · Vinhos",
    title: "Construir descoberta orgânica além da mídia paga",
    image: "/media/cases/case-03-ecommerce-vinhos-gsc.png",
    alt: "Evolução de cliques e impressões no Google Search Console de um e-commerce de vinhos, entre dezembro de 2025 e dezembro de 2026.",
    period: "Início do projeto: março de 2026",
    context:
      "A loja dependia da mídia paga para gerar descoberta e vendas. Na busca orgânica, a marca tinha pouca presença diante de concorrentes que ocupavam os espaços de pesquisa.",
    objective:
      "Desenvolver a busca orgânica como canal adicional de descoberta de produtos e oportunidades de venda, reduzindo a dependência exclusiva de cliques pagos.",
    evidence: "Recorte de evolução de cliques e impressões acompanhado no Google Search Console.",
  },
  {
    number: "04",
    sector: "Energia · Energia solar",
    title: "Transformar execução em evidência para a renovação",
    image: "/media/cases/case-04-energia-solar-gsc.png",
    alt: "Evolução de cliques e impressões no Google Search Console de um projeto de energia solar, entre dezembro de 2025 e dezembro de 2026.",
    period: "Março de 2026 · plano de recuperação de 90 dias",
    context:
      "O SEO fazia parte do pacote de marketing, mas a evolução orgânica não estava clara para o cliente. A renovação do contrato exigia uma conversa sustentada por evidências compreensíveis.",
    objective:
      "Organizar prioridades e tornar a evolução orgânica acompanhável, contribuindo para uma discussão de renovação baseada em trabalho e sinais observáveis — não apenas em tarefas executadas.",
    evidence: "Recorte de evolução de cliques e impressões acompanhado no Google Search Console.",
  },
  {
    number: "05",
    sector: "Serviços B2B · Câmbio",
    title: "Abrir um caminho de descoberta além do relacionamento",
    image: "/media/cases/case-05-cambio-gsc.png",
    alt: "Evolução de cliques e impressões no Google Search Console de uma empresa de câmbio, entre dezembro de 2025 e dezembro de 2026.",
    period: "Início do projeto: fevereiro de 2026",
    context:
      "A operação comercial dependia de indicações e relacionamento. Empresas que pesquisavam soluções de câmbio encontravam, com mais facilidade, outros fornecedores.",
    objective:
      "Fortalecer a presença nas buscas de empresas que precisam de soluções de câmbio e desenvolver um canal de descoberta além da rede de relacionamentos.",
    evidence: "Recorte de evolução de cliques e impressões acompanhado no Google Search Console.",
  },
];

const contextCards = [
  {
    number: "01",
    title: "O ponto de partida",
    text: "Qual era a situação da empresa, como as pessoas a encontravam e onde a presença digital deixava de acompanhar a demanda.",
  },
  {
    number: "02",
    title: "O objetivo do projeto",
    text: "Qual problema de negócio precisava ser enfrentado — descoberta local, dependência de mídia paga, concorrência ou clareza de evolução.",
  },
  {
    number: "03",
    title: "A evidência acompanhada",
    text: "Quais sinais podem ser observados nos dados disponíveis, sem confundir atividade executada com resultado comercial comprovado.",
  },
];

const workPrinciples = [
  {
    icon: Search,
    title: "Entender antes de prescrever",
    text: "Analisamos contexto, demanda, concorrência, estrutura do site e sinais de busca antes de escolher a intervenção.",
  },
  {
    icon: Target,
    title: "Priorizar o que importa",
    text: "O plano conecta limitações encontradas às oportunidades e aos objetivos reais da operação.",
  },
  {
    icon: FileText,
    title: "Executar com método",
    text: "Técnica, arquitetura, conteúdo e autoridade são trabalhados conforme o gargalo de cada projeto.",
  },
  {
    icon: BarChart3,
    title: "Acompanhar e aprender",
    text: "Os sinais são observados ao longo do tempo para orientar ajustes e dar contexto à evolução.",
  },
];

const faqs = [
  {
    question: "Por que os nomes das empresas não aparecem?",
    answer:
      "Alguns projetos são atendidos em modelo white-label ou possuem informações comerciais confidenciais. Por isso, preservamos a identificação das empresas e mostramos apenas o contexto necessário para compreender o desafio e as evidências disponíveis.",
  },
  {
    question: "Os resultados desses cases são uma garantia para minha empresa?",
    answer:
      "Não. Cada mercado tem concorrência, demanda, histórico e ponto de partida próprios. Os cases demonstram situações reais e formas de acompanhamento, mas não representam promessa de posição, prazo, tráfego ou faturamento para outro projeto.",
  },
  {
    question: "O que os gráficos do Google Search Console comprovam?",
    answer:
      "Eles mostram sinais de visibilidade e interação orgânica, como impressões e cliques, no período exibido. Esses dados ajudam a acompanhar a busca, mas não devem ser tratados isoladamente como prova de vendas ou leads.",
  },
  {
    question: "A AUDITSEO trabalha apenas com SEO?",
    answer:
      "A atuação conecta SEO técnico, intenção de busca, conteúdo, autoridade de entidade e Search Intelligence. A combinação depende do diagnóstico e da necessidade de cada negócio.",
  },
];

function SectionIntro({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <span className="mb-4 block font-mono text-[11px] font-bold uppercase tracking-[0.17em] text-[#b28453] md:text-xs">
        {eyebrow}
      </span>
      <h2
        className={
          "font-display text-[32px] font-bold leading-[1.08] tracking-[-0.035em] sm:text-[40px] md:text-[52px] " +
          (light ? "text-[#11100f]" : "text-[#f8f8f8]")
        }
      >
        {title}
      </h2>
      {description ? (
        <p
          className={
            "mx-auto mt-5 max-w-3xl text-base leading-[1.75] md:mt-6 md:text-lg " +
            (light ? "text-[#11100f]/72" : "text-[#f8f8f8]/70")
          }
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

function WhatsAppLink({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-[#b28453] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#e0d3c3] hover:text-[#11100f] sm:text-base " +
        className
      }
    >
      {children}
      <MessageCircle size={18} aria-hidden="true" />
    </a>
  );
}

export default function CasesPage({ onNavigate }: CasesPageProps) {
  return (
    <main className="overflow-hidden bg-[#11100f] text-[#f8f8f8]">
      <section className="relative isolate overflow-hidden pb-20 pt-[124px] md:pb-28 md:pt-[158px]">
        <div className="pointer-events-none absolute -right-40 top-8 -z-10 h-[520px] w-[520px] rounded-full bg-[#b28453]/10 blur-[150px]" />
        <div className="pointer-events-none absolute -bottom-48 left-[-180px] -z-10 h-[420px] w-[420px] rounded-full bg-[#b28453]/[0.06] blur-[130px]" />
        <div className="container relative mx-auto max-w-[1240px] px-6 xl:px-12">
          <div className="max-w-[980px]">
            <span className="mb-5 block font-mono text-[11px] font-bold uppercase tracking-[0.17em] text-[#b28453] md:text-xs">
              CASES · PROJETOS E EVIDÊNCIAS
            </span>
            <h1 className="font-display text-[42px] font-bold leading-[1.02] tracking-[-0.045em] text-[#f8f8f8] sm:text-[54px] md:text-[72px]">
              SEO deixa de ser promessa quando o trabalho pode ser acompanhado.
            </h1>
            <p className="mt-7 max-w-[850px] text-base leading-[1.8] text-[#f8f8f8]/76 sm:text-lg md:text-xl">
              Cada projeto começa em um contexto diferente. Aqui você encontra recortes de desafios
              atendidos pela AUDITSEO, os objetivos definidos para cada operação e as evidências que
              ajudam a acompanhar a presença orgânica ao longo do tempo.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#cases"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-[#b28453] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#e0d3c3] hover:text-[#11100f] sm:text-base"
              >
                Explorar os projetos
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a
                href="#metodo"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#b28453]/45 px-7 py-4 text-sm font-bold text-[#e0d3c3] transition-colors hover:bg-[#b28453]/10 sm:text-base"
              >
                Como avaliamos cada case
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f8f8f8]/48">
              Contexto real. Objetivos claros. Evidência sem promessas artificiais.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#e0d3c3] py-20 text-[#11100f] md:py-28">
        <div className="container mx-auto max-w-[1240px] px-6 xl:px-12">
          <SectionIntro
            light
            eyebrow="Antes da métrica, o contexto"
            title="Os mesmos números podem significar coisas diferentes em cada negócio."
            description="Uma clínica, um e-commerce e uma operação B2B não disputam a mesma demanda. Por isso, cada case precisa ser lido a partir do seu cenário e do objetivo que orientou o trabalho."
          />
          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
            {contextCards.map((item) => (
              <article
                key={item.number}
                className="rounded-[22px] border border-[#11100f]/10 bg-[#f8f8f8]/58 p-7 shadow-[0_18px_55px_rgba(17,16,15,0.07)] md:p-8"
              >
                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#8c613c]">
                  {item.number}
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-[#11100f]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-[1.8] text-[#11100f]/72 md:text-base">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-9 max-w-4xl border-l-[3px] border-[#b28453] pl-5 text-sm leading-[1.8] text-[#11100f]/76 md:mt-12 md:pl-7 md:text-base">
            Os nomes das empresas foram preservados por confidencialidade. Os gráficos apresentados
            são recortes de acompanhamento; não substituem a análise de conversões, receita ou
            outros indicadores de negócio.
          </div>
        </div>
      </section>

      <section id="metodo" className="scroll-mt-24 bg-[#11100f] py-20 md:py-28">
        <div className="container mx-auto max-w-[1240px] px-6 xl:px-12">
          <SectionIntro
            eyebrow="O método por trás dos projetos"
            title="Não começamos escolhendo palavras-chave. Começamos localizando o gargalo."
            description="A atuação combina leitura de contexto, priorização e execução. A frente de trabalho muda conforme o problema que limita a descoberta e a consideração da empresa."
          />
          <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
            {workPrinciples.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#b28453]/20 bg-[#171614] p-6 md:p-7"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#b28453]/30 bg-[#b28453]/[0.08]">
                    <Icon className="h-5 w-5 text-[#b28453]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight text-[#f8f8f8] md:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.8] text-[#f8f8f8]/68 md:text-base">
                      {item.text}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="cases" className="scroll-mt-24 bg-[#e0d3c3] py-20 text-[#11100f] md:py-28">
        <div className="container mx-auto max-w-[1320px] px-6 xl:px-12">
          <SectionIntro
            light
            eyebrow="Projetos em campo"
            title="Cinco contextos. Cinco desafios. A mesma exigência: evidência."
            description="Veja o ponto de partida, o objetivo de cada projeto e um recorte dos dados acompanhados. As empresas permanecem sem identificação pública por respeito à confidencialidade."
          />
          <div className="mt-12 space-y-6 md:mt-16 md:space-y-8">
            {cases.map((item) => (
              <article
                key={item.number}
                className="grid overflow-hidden rounded-[24px] border border-[#11100f]/10 bg-[#f8f8f8]/68 shadow-[0_22px_65px_rgba(17,16,15,0.09)] lg:grid-cols-[1.12fr_0.88fr]"
              >
                <div className="flex min-h-[220px] items-center justify-center bg-white p-3 sm:p-5 lg:min-h-[340px] lg:p-6">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading={item.number === "01" ? "eager" : "lazy"}
                    decoding="async"
                    className="h-auto max-h-[420px] w-full rounded-xl object-contain"
                    width={1738}
                    height={780}
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#b28453]/50 font-mono text-xs font-bold text-[#8c613c]">
                      {item.number}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#8c613c]">
                      {item.sector}
                    </span>
                  </div>
                  <h3 className="font-display text-[25px] font-bold leading-[1.12] tracking-[-0.025em] text-[#11100f] sm:text-[29px]">
                    {item.title}
                  </h3>
                  <dl className="mt-7 space-y-5">
                    <div>
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8c613c]">
                        Período
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold leading-[1.6] text-[#11100f]/82">
                        {item.period}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8c613c]">
                        Contexto inicial
                      </dt>
                      <dd className="mt-1.5 text-sm leading-[1.7] text-[#11100f]/76">
                        {item.context}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8c613c]">
                        Objetivo do projeto
                      </dt>
                      <dd className="mt-1.5 text-sm leading-[1.7] text-[#11100f]/76">
                        {item.objective}
                      </dd>
                    </div>
                    <div className="border-t border-[#11100f]/10 pt-4">
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8c613c]">
                        Evidência apresentada
                      </dt>
                      <dd className="mt-1.5 flex gap-2 text-xs leading-[1.7] text-[#11100f]/65">
                        <BarChart3
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#8c613c]"
                          aria-hidden="true"
                        />
                        {item.evidence}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-9 max-w-4xl text-center text-xs leading-[1.8] text-[#11100f]/62 md:text-sm">
            Os gráficos não representam, isoladamente, vendas ou leads. Resultados variam conforme
            mercado, concorrência, histórico, sazonalidade e ponto de partida. Não há promessa de
            posição ou prazo.
          </p>
        </div>
      </section>

      <section className="bg-[#11100f] py-20 md:py-28">
        <div className="container mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center xl:px-12">
          <div>
            <span className="mb-4 block font-mono text-[11px] font-bold uppercase tracking-[0.17em] text-[#b28453] md:text-xs">
              Como interpretar a evolução
            </span>
            <h2 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#f8f8f8] sm:text-[40px] md:text-[48px]">
              Uma boa análise separa atividade, sinal e resultado de negócio.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-[1.8] text-[#f8f8f8]/70 md:text-lg">
              Publicar uma página é atividade. Ganhar impressões é um sinal de visibilidade. Gerar
              contatos qualificados e receita exige acompanhamento adicional. Nos cases, mostramos o
              que os dados disponíveis permitem afirmar — e não extrapolamos o que eles não
              comprovam.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              "Atividade: o que foi planejado e executado no projeto.",
              "Sinal: o que mudou na descoberta, nas impressões e nos cliques.",
              "Negócio: o que pode ser relacionado a contatos, oportunidades e receita quando existe mensuração adequada.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-2xl border border-[#b28453]/20 bg-[#171614] p-6"
              >
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#b28453]"
                  aria-hidden="true"
                />
                <p className="text-sm leading-[1.75] text-[#f8f8f8]/78 md:text-base">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-[#e0d3c3] py-20 text-[#11100f] md:py-28">
        <div className="container mx-auto max-w-[980px] px-6 xl:px-12">
          <SectionIntro
            light
            eyebrow="Dúvidas comuns"
            title="O que vale saber ao avaliar um case"
          />
          <div className="mt-10 divide-y divide-[#11100f]/15 border-y border-[#11100f]/15">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-lg font-bold leading-snug marker:hidden sm:text-xl">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#b28453]/45 text-[#8c613c] transition-transform group-open:rotate-45">
                    <span aria-hidden="true" className="text-xl font-normal">
                      +
                    </span>
                  </span>
                </summary>
                <p className="max-w-3xl pr-10 pt-4 text-sm leading-[1.8] text-[#11100f]/72 md:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#11100f] py-24 text-center md:py-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[620px] -translate-x-1/2 rounded-full bg-[#b28453]/[0.08] blur-[130px]" />
        <div className="container relative mx-auto max-w-[980px] px-6 xl:px-12">
          <span className="mb-4 block font-mono text-[11px] font-bold uppercase tracking-[0.17em] text-[#b28453] md:text-xs">
            Próximo passo
          </span>
          <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.035em] text-[#f8f8f8] sm:text-[44px] md:text-[58px]">
            Seu negócio pode estar deixando demanda escapar na busca.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.8] text-[#f8f8f8]/72 md:text-lg">
            Traga o contexto da sua empresa. A conversa começa identificando o que os dados mostram,
            onde estão as limitações e quais oportunidades merecem ser avaliadas primeiro.
          </p>
          <WhatsAppLink className="mt-9">Conversar sobre meu projeto</WhatsAppLink>
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
