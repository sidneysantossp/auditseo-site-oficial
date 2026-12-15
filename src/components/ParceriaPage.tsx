import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import SiteFooter from "./SiteFooter";

interface ParceriaPageProps {
  onNavigate: (targetId: string) => void;
}

const whatsappHref =
  "https://wa.me/5511996384376?text=Ol%C3%A1%2C%20Sidney!%20Gostaria%20de%20bater%20um%20papo%20sobre%20como%20funciona%20a%20parceria%20para%20ag%C3%AAncias%20da%20AUDITSEO.";

const cases = [
  {
    number: "01",
    title: "Psiquiatria — agenda dependente de indicação",
    image: "/media/cases/case-01-psiquiatria-gsc.png",
    alt: "Google Search Console do projeto de psiquiatria, com evolução de cliques e impressões entre dezembro de 2025 e dezembro de 2026.",
    start: "Janeiro de 2026",
    situation:
      "Clínica com boa reputação, mas pouca visibilidade nas buscas de quem procura ajuda. A chegada de novos pacientes dependia quase exclusivamente de indicações.",
    goal:
      "Ampliar a presença nas buscas locais de pessoas que procuram tratamento e transformar essa descoberta em oportunidades de agendamento, sem depender apenas de indicação ou Ads.",
  },
  {
    number: "02",
    title: "Pediatria particular — a mãe pesquisava, achava o concorrente",
    image: "/media/cases/case-02-pediatria-gsc.png",
    alt: "Google Search Console do projeto de pediatria particular, com evolução de cliques e impressões entre dezembro de 2025 e dezembro de 2026.",
    start: "Fevereiro de 2026",
    situation:
      "Consultório particular com agenda disputada. Quando uma mãe pesquisava por pediatra na cidade, outros nomes apareciam antes e concentravam a descoberta.",
    goal:
      "Fortalecer a presença do consultório nas buscas de mães da região e ampliar a agenda particular sem depender apenas de indicação ou Ads.",
  },
  {
    number: "03",
    title: "E-commerce de vinhos — vendia no Ads, invisível no Google",
    image: "/media/cases/case-03-ecommerce-vinhos-gsc.png",
    alt: "Google Search Console do e-commerce de vinhos, com evolução de cliques e impressões entre dezembro de 2025 e dezembro de 2026.",
    start: "Março de 2026",
    situation:
      "Loja dependente de mídia paga. Na busca orgânica, a marca tinha pouca presença enquanto concorrentes ocupavam o espaço de descoberta.",
    goal:
      "Desenvolver a busca orgânica como canal próprio de descoberta e venda, reduzindo a dependência exclusiva dos cliques pagos.",
  },
  {
    number: "04",
    title: "Energia solar — o contrato que quase não renovou",
    image: "/media/cases/case-04-energia-solar-gsc.png",
    alt: "Google Search Console do projeto de energia solar, com evolução de cliques e impressões entre dezembro de 2025 e dezembro de 2026.",
    start: "Março de 2026 — plano emergencial de 90 dias proposto após o início da parceria",
    situation:
      "SEO estava incluído no pacote, mas o orgânico permanecia parado e a renovação estava apertada. O projeto precisava transformar execução em evidência compreensível para o cliente.",
    goal:
      "Transformar a evolução orgânica em argumento para a renovação de 2027. A conversa, que começou como defesa do contrato, passou a abrir espaço para expansão.",
  },
  {
    number: "05",
    title: "Câmbio — empresa que só fechava por relacionamento",
    image: "/media/cases/case-05-cambio-gsc.png",
    alt: "Google Search Console do projeto de câmbio, com evolução de cliques e impressões entre dezembro de 2025 e dezembro de 2026.",
    start: "Fevereiro de 2026",
    situation:
      "Operação dependente de indicações e relacionamento comercial. No Google, empresas que procuravam soluções de câmbio encontravam principalmente os concorrentes.",
    goal:
      "Aumentar a presença nas buscas de empresas que precisam de câmbio e abrir um canal de demanda além do relacionamento comercial.",
  },
];

const painPoints = [
  "O cliente paga pelo pacote completo, mas o SEO virou item de checklist: um texto por mês, ajuste de título e relatório que ninguém lê.",
  "Sem especialista dedicado, o orgânico fica parado enquanto o concorrente do cliente avança.",
  "Na renovação, o cliente pergunta “e o Google?” — e uma resposta fraca coloca o contrato inteiro em risco, inclusive o social e o Ads que funcionam.",
];

const deliveryItems = [
  "Diagnóstico real do site do seu cliente: onde a presença quebra e o que priorizar.",
  "Execução contínua: técnico, conteúdo orientado à intenção de busca, autoridade e busca local ou IA quando fizer sentido.",
  "Relatório white-label com a sua marca, pronto para você apresentar.",
  "Você mantém relacionamento, reunião e narrativa. A gente fica nos bastidores — ou entra na reunião técnica em nome da sua agência, se você quiser.",
];

const steps = [
  {
    title: "Você escolhe 1 cliente para começar",
    text: "Pode ser a conta que mais precisa de SEO ou aquela que mais cobra evolução orgânica.",
  },
  {
    title: "A gente diagnostica e executa o piloto",
    text: "Definimos escopo e prazo, organizamos as prioridades e colocamos a execução especializada em andamento.",
  },
  {
    title: "Você apresenta os resultados com a sua marca",
    text: "A entrega é white-label. Se fizer sentido para sua operação, evoluímos para pacotes de 3 ou 5 clientes.",
  },
];

const packages = [
  {
    name: "Piloto",
    count: "1 cliente",
    description: "Para conhecer o trabalho na prática, com escopo e prazo definidos, sem compromisso de volume.",
    detail: "Comece por uma conta.",
  },
  {
    name: "Pacote 3 clientes",
    count: "3 clientes",
    description: "Para estruturar SEO nas contas da carteira que mais precisam de presença orgânica.",
    detail: "Amplie a capacidade de entrega.",
  },
  {
    name: "Pacote 5 clientes",
    count: "5 clientes",
    description: "Uma retaguarda de SEO para apoiar uma parte maior da carteira da sua agência.",
    detail: "Dê escala à parceria.",
  },
];

const faqs = [
  {
    question: "Vocês falam com meu cliente?",
    answer: "Só se você pedir, e sempre em nome da sua agência.",
  },
  {
    question: "Preciso trocar minha equipe?",
    answer: "Não. A gente complementa sua operação onde falta especialista em SEO.",
  },
  {
    question: "Em quanto tempo aparece resultado?",
    answer:
      "SEO é médio e longo prazo. Os primeiros sinais costumam aparecer em meses, não semanas. Quem promete diferente está vendendo historinha.",
  },
  {
    question: "E se eu quiser parar?",
    answer: "O piloto tem escopo e prazo fechados, sem amarração.",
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
        className={`font-display text-[32px] font-bold leading-[1.08] tracking-[-0.035em] sm:text-[40px] md:text-[52px] ${light ? "text-[#11100f]" : "text-[#f8f8f8]"}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mx-auto mt-5 max-w-3xl text-base leading-[1.75] md:mt-6 md:text-lg ${light ? "text-[#11100f]/72" : "text-[#f8f8f8]/70"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

function WhatsAppLink({
  children,
  secondary = false,
  className = "",
}: {
  children: ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-bold transition-all duration-300 sm:text-base ${
        secondary
          ? "border border-[#b28453]/55 text-[#e0d3c3] hover:bg-[#b28453]/10"
          : "bg-[#b28453] text-white hover:bg-[#e0d3c3] hover:text-[#11100f]"
      } ${className}`}
    >
      {children}
      <MessageCircle size={18} aria-hidden="true" />
    </a>
  );
}

export default function ParceriaPage({ onNavigate }: ParceriaPageProps) {
  return (
    <main className="overflow-hidden bg-[#11100f] text-[#f8f8f8]">
      <section className="relative isolate overflow-hidden pb-20 pt-[124px] md:pb-28 md:pt-[158px]">
        <div className="pointer-events-none absolute -right-40 top-8 -z-10 h-[520px] w-[520px] rounded-full bg-[#b28453]/10 blur-[150px]" />
        <div className="pointer-events-none absolute -bottom-48 left-[-180px] -z-10 h-[420px] w-[420px] rounded-full bg-[#b28453]/[0.06] blur-[130px]" />
        <div className="container relative mx-auto max-w-[1240px] px-6 xl:px-12">
          <div className="max-w-[960px]">
            <span className="mb-5 block font-mono text-[11px] font-bold uppercase tracking-[0.17em] text-[#b28453] md:text-xs">
              PARCERIA WHITE-LABEL PARA AGÊNCIAS
            </span>
            <h1 className="font-display text-[42px] font-bold leading-[1.02] tracking-[-0.045em] text-[#f8f8f8] sm:text-[54px] md:text-[72px]">
              O SEO que você vende no pacote precisa entregar. A gente executa nos bastidores.
            </h1>
            <p className="mt-7 max-w-[820px] text-base leading-[1.8] text-[#f8f8f8]/76 sm:text-lg md:text-xl">
              Você tem 5, 10, 20 clientes pagando pacote de marketing com SEO incluso. E sabe a verdade: quem segura esses contratos hoje é o social e o Ads. O orgânico não cresce, o cliente percebe — e, na renovação, ele cobra. A AUDITSEO entra como seu braço de SEO: execução especializada, white-label, sem você montar equipe interna.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink>Falar no WhatsApp</WhatsAppLink>
              <a
                href="#como-funciona"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#b28453]/45 px-7 py-4 text-sm font-bold text-[#e0d3c3] transition-colors hover:bg-[#b28453]/10 sm:text-base"
              >
                Ver como funciona
                <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f8f8f8]/42">
              Sua agência na frente. Especialistas em SEO no bastidor.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#e0d3c3] py-20 text-[#11100f] md:py-28">
        <div className="container mx-auto max-w-[1240px] px-6 xl:px-12">
          <SectionIntro
            light
            eyebrow="A realidade de muitas agências"
            title="Sejamos honestos sobre o SEO dentro do pacote"
            description="O cliente contratou uma entrega completa. Mas, quando o orgânico não evolui, a percepção de valor do pacote inteiro fica em jogo."
          />
          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
            {painPoints.map((point, index) => (
              <article
                key={point}
                className="rounded-[22px] border border-[#11100f]/10 bg-[#f8f8f8]/55 p-7 shadow-[0_18px_55px_rgba(17,16,15,0.07)] md:p-8"
              >
                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#8c613c]">
                  0{index + 1}
                </span>
                <p className="mt-5 text-base font-medium leading-[1.75] text-[#11100f]/82 md:text-[17px]">
                  {point}
                </p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-9 max-w-4xl border-l-[3px] border-[#b28453] pl-5 text-base leading-[1.8] text-[#11100f]/78 md:mt-12 md:pl-7 md:text-lg">
            Não é falta de esforço da sua equipe. SEO bem executado exige especialista, método e constância — e montar isso dentro de uma agência enxuta custa mais que o contrato de muitos clientes.
          </div>
        </div>
      </section>

      <section className="bg-[#11100f] py-20 md:py-28">
        <div className="container mx-auto max-w-[1240px] px-6 xl:px-12">
          <SectionIntro
            eyebrow="A virada na renovação"
            title="Um projeto de SEO bem executado muda a conversa da renovação"
            description="Quando o cliente vê cliques, impressões e evolução de visibilidade mês a mês no Search Console, o pacote deixa de ser apenas uma lista de tarefas e passa a ter uma evolução que pode ser acompanhada."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:mt-16 md:grid-cols-2">
            {deliveryItems.map((item) => (
              <div
                key={item}
                className="flex gap-4 rounded-2xl border border-[#b28453]/20 bg-[#171614] p-6 md:p-7"
              >
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#b28453]" />
                <p className="text-sm leading-[1.75] text-[#f8f8f8]/76 md:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-9 max-w-3xl text-center text-sm leading-[1.75] text-[#e0d3c3]/70 md:text-base">
            Não prometemos “topo do Google”. Posições e prazos dependem do mercado, da concorrência e do ponto de partida de cada projeto.
          </p>
        </div>
      </section>

      <section id="resultados" className="scroll-mt-24 bg-[#e0d3c3] py-20 text-[#11100f] md:py-28">
        <div className="container mx-auto max-w-[1320px] px-6 xl:px-12">
          <SectionIntro
            light
            eyebrow="Prova em dados"
            title="Resultados de projetos executados com agências parceiras"
            description="Prints do Google Search Console de clientes atendidos via parceria white-label. Nomes preservados por confidencialidade."
          />
          <div className="mt-12 space-y-6 md:mt-16 md:space-y-8">
            {cases.map((item) => (
              <article
                key={item.number}
                className="grid overflow-hidden rounded-[24px] border border-[#11100f]/10 bg-[#f8f8f8]/65 shadow-[0_22px_65px_rgba(17,16,15,0.09)] lg:grid-cols-[1.12fr_0.88fr]"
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
                  <div className="mb-5 flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#b28453]/50 font-mono text-xs font-bold text-[#8c613c]">
                      {item.number}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#8c613c]">
                      Projeto parceiro
                    </span>
                  </div>
                  <h3 className="font-display text-[25px] font-bold leading-[1.12] tracking-[-0.025em] text-[#11100f] sm:text-[29px]">
                    {item.title}
                  </h3>
                  <dl className="mt-7 space-y-5">
                    <div>
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8c613c]">
                        Início do projeto
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold leading-[1.6] text-[#11100f]/82">
                        {item.start}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8c613c]">
                        Situação
                      </dt>
                      <dd className="mt-1.5 text-sm leading-[1.7] text-[#11100f]/76">
                        {item.situation}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8c613c]">
                        Objetivo
                      </dt>
                      <dd className="mt-1.5 text-sm leading-[1.7] text-[#11100f]/76">
                        {item.goal}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-9 max-w-4xl text-center text-xs leading-[1.8] text-[#11100f]/62 md:text-sm">
            Resultados variam por mercado, concorrência e ponto de partida. Não garantimos posição nem prazo — garantimos método, execução e transparência nos dados.
          </p>
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-24 bg-[#11100f] py-20 md:py-28">
        <div className="container mx-auto max-w-[1240px] px-6 xl:px-12">
          <SectionIntro
            eyebrow="Uma parceria simples de começar"
            title="Você mantém a conta. A gente assume a execução de SEO."
            description="Sem mudar a estrutura comercial da sua agência e sem expor um fornecedor ao cliente final."
          />
          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="relative rounded-[22px] border border-[#b28453]/22 bg-[#171614] p-7 md:p-8"
              >
                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#b28453]">
                  ETAPA 0{index + 1}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold leading-[1.14] text-[#f8f8f8]">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-[1.75] text-[#f8f8f8]/68">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pacotes" className="scroll-mt-24 bg-[#e0d3c3] py-20 text-[#11100f] md:py-28">
        <div className="container mx-auto max-w-[1240px] px-6 xl:px-12">
          <SectionIntro
            light
            eyebrow="Modelos de parceria"
            title="Comece com uma conta. Expanda quando fizer sentido."
            description="O formato da parceria acompanha o tamanho da oportunidade e a realidade da carteira da sua agência."
          />
          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
            {packages.map((item, index) => (
              <article
                key={item.name}
                className={`flex flex-col rounded-[24px] border p-7 shadow-[0_20px_60px_rgba(17,16,15,0.08)] md:p-8 ${
                  index === 0
                    ? "border-[#b28453]/65 bg-[#11100f] text-[#f8f8f8]"
                    : "border-[#11100f]/10 bg-[#f8f8f8]/62 text-[#11100f]"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.15em] ${
                    index === 0 ? "text-[#b28453]" : "text-[#8c613c]"
                  }`}
                >
                  {item.count}
                </span>
                <h3 className="mt-4 font-display text-[29px] font-bold leading-tight">
                  {item.name}
                </h3>
                <p
                  className={`mt-5 flex-1 text-sm leading-[1.75] ${
                    index === 0 ? "text-[#f8f8f8]/70" : "text-[#11100f]/70"
                  }`}
                >
                  {item.description}
                </p>
                <div
                  className={`mt-7 border-t pt-5 text-xs font-semibold uppercase tracking-[0.08em] ${
                    index === 0
                      ? "border-[#b28453]/25 text-[#e0d3c3]"
                      : "border-[#11100f]/12 text-[#6d5132]"
                  }`}
                >
                  {item.detail}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-7 text-center text-sm text-[#11100f]/62">
            Escopo e condições são definidos em reunião, de acordo com cada operação.
          </p>
        </div>
      </section>

      <section className="bg-[#11100f] py-20 md:py-28">
        <div className="container mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-2 lg:items-center xl:px-12">
          <div>
            <span className="mb-4 block font-mono text-[11px] font-bold uppercase tracking-[0.17em] text-[#b28453] md:text-xs">
              Confidencialidade white-label
            </span>
            <h2 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#f8f8f8] sm:text-[40px] md:text-[52px]">
              Seu cliente continua seu. Sua marca continua na frente.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-[1.8] text-[#f8f8f8]/70 md:text-lg">
              A AUDITSEO atua como retaguarda especializada. Não abordamos, não disputamos e não aparecemos para o cliente final sem sua autorização.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              "Seu cliente continua sob relacionamento e gestão da sua agência.",
              "Entregas e relatórios podem seguir a identidade da sua agência.",
              "Qualquer contato externo depende da sua autorização.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-2xl border border-[#b28453]/20 bg-[#171614] p-6"
              >
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#b28453]" />
                <p className="text-sm leading-[1.75] text-[#f8f8f8]/78 md:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-[#e0d3c3] py-20 text-[#11100f] md:py-28">
        <div className="container mx-auto max-w-[980px] px-6 xl:px-12">
          <SectionIntro light eyebrow="Dúvidas comuns" title="O que você precisa saber antes de começar" />
          <div className="mt-10 divide-y divide-[#11100f]/15 border-y border-[#11100f]/15">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-lg font-bold leading-snug marker:hidden sm:text-xl">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#b28453]/45 text-[#8c613c] transition-transform group-open:rotate-45">
                    <span aria-hidden="true" className="text-xl font-normal">+</span>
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
            Quer testar com um cliente primeiro?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.8] text-[#f8f8f8]/72 md:text-lg">
            Chama no WhatsApp, me conta quantos clientes você tem no pacote e qual deles mais cobra SEO. A gente avalia se faz sentido — sem proposta empurrada.
          </p>
          <WhatsAppLink className="mt-9">Chamar no WhatsApp</WhatsAppLink>
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
