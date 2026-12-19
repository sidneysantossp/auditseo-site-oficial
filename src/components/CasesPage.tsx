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
    metrics: [
      { label: "Cliques", value: "480 mil" },
      { label: "Impressões", value: "22,9 mi" },
      { label: "CTR média", value: "2,1%" },
      { label: "Posição média", value: "8,1" },
    ],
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
    metrics: [
      { label: "Cliques", value: "394 mil" },
      { label: "Impressões", value: "18,9 mi" },
      { label: "CTR média", value: "2,1%" },
      { label: "Posição média", value: "8,9" },
    ],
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
    metrics: [
      { label: "Cliques", value: "90,1 mil" },
      { label: "Impressões", value: "4,95 mi" },
      { label: "CTR média", value: "1,8%" },
      { label: "Posição média", value: "7,2" },
    ],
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
    metrics: [
      { label: "Cliques", value: "34,1 mil" },
      { label: "Impressões", value: "1,90 mi" },
      { label: "CTR média", value: "1,8%" },
      { label: "Posição média", value: "7,2" },
    ],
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
    metrics: [
      { label: "Cliques", value: "56,8 mil" },
      { label: "Impressões", value: "2,58 mi" },
      { label: "CTR média", value: "2,2%" },
      { label: "Posição média", value: "10,6" },
    ],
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
    title: "O Google não encontra as páginas certas",
    text: "Investigamos rastreamento e indexação, páginas excluídas, canonical, redirecionamentos, arquitetura e links internos. Se a página certa não pode ser encontrada ou entendida, publicar mais conteúdo não resolve o bloqueio.",
  },
  {
    icon: Target,
    title: "A empresa aparece, mas não conquista o clique",
    text: "Cruzamos as consultas que geram impressões com a intenção de quem pesquisa, o conteúdo da página e os concorrentes presentes no resultado. O foco é descobrir por que outra opção parece responder melhor àquela busca.",
  },
  {
    icon: BarChart3,
    title: "O tráfego chega, mas não vira oportunidade",
    text: "Analisamos a conexão entre pesquisa, página de destino e oferta, além dos caminhos de contato no celular e da medição de formulários, ligações, WhatsApp e CRM. Mais visitas não corrigem uma conversão mal resolvida.",
  },
  {
    icon: FileText,
    title: "A jornada de busca mudou com a inteligência artificial",
    text: "Além da busca tradicional, avaliamos se a marca e seu conteúdo estão preparados para experiências generativas: páginas acessíveis, informação útil, fontes claras e identidade consistente. Não se resolve isso multiplicando páginas automáticas.",
  },
];

const faqs = [
  {
    question: "Tenho uma agência há meses, mas o SEO não evolui. Vocês vão recomendar trocar?",
    answer:
      "Não começamos exigindo a troca de fornecedor. Primeiro colocamos lado a lado o objetivo contratado, o que foi planejado, o que realmente entrou no ar e o que mudou nos dados. Assim é possível distinguir falta de execução, prioridade equivocada, impedimento técnico, expectativa fora da realidade ou ausência de mensuração. O diagnóstico ajuda a decidir se a equipe atual precisa de direção, se o plano deve mudar ou se a relação já não faz sentido.",
  },
  {
    question:
      "Já contratei agência, freelancer e até tentei fazer SEO internamente. Por que nada funcionou?",
    answer:
      "Porque uma sequência de tarefas não garante que o problema certo esteja sendo resolvido. Publicar artigos, comprar links ou ajustar títulos pode ter pouco efeito quando as páginas não são indexadas, a arquitetura confunde o buscador, o conteúdo não corresponde à intenção ou os concorrentes respondem melhor à demanda. Antes de acrescentar mais entregas, investigamos onde a descoberta está falhando e qual gargalo merece prioridade.",
  },
  {
    question: "Como vocês descobrem se o problema é técnico, de conteúdo ou de estratégia?",
    answer:
      "A análise cruza rastreamento e indexação, estrutura e histórico do site, páginas e consultas do Search Console, intenção de busca, concorrência e, quando há dados configurados, comportamento e conversões no Analytics ou CRM. Procuramos padrões: páginas importantes que não aparecem, impressões sem cliques, visitas sem contato ou oportunidades que a concorrência está capturando. A prioridade vem da evidência, não de uma lista padrão.",
  },
  {
    question: "Vou precisar jogar fora tudo o que a outra agência ou o freelancer já fez?",
    answer:
      "Não necessariamente — e refazer tudo sem diagnóstico pode destruir sinais que já funcionam. Avaliamos quais páginas atraem demanda, quais conteúdos ainda são úteis, que autoridade foi construída e onde existem duplicidade, canibalização ou problemas técnicos. O que tem valor é preservado; mudanças maiores só entram quando há uma razão clara e um plano para reduzir riscos.",
  },
  {
    question: "O que foi feito para chegar aos resultados que aparecem nos cases?",
    answer:
      "Cada projeto parte de um gargalo diferente. A lógica é entender como o público procura a solução, quais páginas disputam essas buscas, o que impede o site de ser encontrado ou escolhido e quais ajustes têm maior impacto potencial. A partir daí, priorizamos a base técnica, a estrutura, a intenção e a qualidade do conteúdo, a autoridade e a jornada de conversão conforme a necessidade. Os gráficos mostram os indicadores registrados no Search Console; eles não permitem atribuir cada clique a uma ação isolada.",
  },
  {
    question: "Como sei se o SEO está trazendo negócio, e não apenas visitas?",
    answer:
      "Acompanhamos cada etapa separadamente. O Search Console ajuda a entender visibilidade, consultas e cliques; Analytics e CRM ajudam a relacionar a origem das visitas a formulários, ligações, conversas, oportunidades qualificadas e vendas, quando essa mensuração está configurada. Um relatório de tarefas ou um gráfico de tráfego, sozinho, não comprova faturamento. O objetivo é conectar a evolução da busca ao que importa para a operação.",
  },
  {
    question: "SEO ainda funciona agora que o Google e outras plataformas respondem com IA?",
    answer:
      "Sim, mas a estratégia precisa considerar como as pessoas descobrem e avaliam empresas nessa nova jornada. A própria orientação atual do Google explica que recursos generativos da Pesquisa continuam apoiados nos sistemas centrais de classificação e qualidade. Conteúdo útil e confiável, páginas acessíveis e uma presença digital coerente continuam importantes; produzir grande volume de páginas automáticas ou escrever apenas para agradar a IA não é atalho.",
  },
  {
    question: "É possível medir se minha empresa aparece nas respostas de IA?",
    answer:
      "No Google, o Search Console já oferece um relatório de performance de IA generativa com impressões e cliques de recursos como AI Overviews e AI Mode, quando a propriedade reúne dados suficientes. Isso não representa todas as respostas do ChatGPT, Gemini ou de outros assistentes, nem comprova geração de leads. Por isso, a leitura precisa combinar os sinais disponíveis em cada ambiente com dados de negócio.",
  },
  {
    question: "Quanto tempo leva para o SEO voltar a funcionar?",
    answer:
      "Não existe um prazo sério que sirva para todos os sites. Corrigir um bloqueio técnico pode produzir sinais diferentes de conquistar espaço em um mercado disputado ou recuperar demanda perdida. No início, definimos uma linha de base e marcos verificáveis — correções implantadas, páginas indexadas, evolução por consulta e página, qualidade dos acessos e oportunidades. Assim, a empresa acompanha progresso real sem receber uma promessa artificial de posição ou faturamento.",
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
            <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-[#f8f8f8]/58">
              Os nomes das empresas foram preservados por confidencialidade. Os desafios e
              indicadores são apresentados sem expor a identidade dos negócios.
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
            title="Cinco projetos. Indicadores concretos da presença orgânica."
            description="Veja o contexto de cada negócio e os números registrados no Google Search Console: cliques, impressões, CTR e posição média no período exibido."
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
                        Indicadores no recorte exibido
                      </dt>
                      <dd className="mt-3 grid grid-cols-2 gap-2">
                        {item.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl bg-[#11100f]/[0.045] px-3 py-3"
                          >
                            <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#8c613c]">
                              {metric.label}
                            </span>
                            <strong className="mt-1 block font-display text-lg font-bold text-[#11100f]">
                              {metric.value}
                            </strong>
                          </div>
                        ))}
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
            Os totais correspondem à janela exibida nos gráficos: 13/12/2025 a 12/12/2026. Como cada
            projeto começou em uma data diferente, parte do histórico pode anteceder o início do
            trabalho; por isso, não atribuímos todo o volume à atuação da AUDITSEO nem tratamos
            cliques e impressões como vendas ou leads. Para medir impacto incremental, é necessário
            comparar períodos equivalentes e conectar a busca aos dados de conversão.
          </p>
        </div>
      </section>

      <section className="bg-[#11100f] py-20 md:py-28">
        <div className="container mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center xl:px-12">
          <div>
            <span className="mb-4 block font-mono text-[11px] font-bold uppercase tracking-[0.17em] text-[#b28453] md:text-xs">
              Além do relatório de tarefas
            </span>
            <h2 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#f8f8f8] sm:text-[40px] md:text-[48px]">
              Você não precisa de mais uma lista de entregas. Precisa saber o que mudou.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-[1.8] text-[#f8f8f8]/70 md:text-lg">
              Uma tarefa concluída só importa quando ajuda a remover um bloqueio ou capturar uma
              oportunidade. Por isso, separamos o que foi corrigido, o sinal que mudou na busca e o
              impacto que pode ser confirmado em contatos, oportunidades e receita.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              "Correção: o impedimento técnico ou estratégico que foi identificado e tratado.",
              "Evolução: o que mudou nas páginas, consultas, impressões, cliques e qualidade dos acessos.",
              "Negócio: o que chegou a contatos qualificados, oportunidades e receita — quando a mensuração permite confirmar essa relação.",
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
            title="Perguntas de quem precisa voltar a confiar no SEO"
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
            Antes de investir em mais SEO, descubra o que está travando.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.8] text-[#f8f8f8]/72 md:text-lg">
            Se você já tentou agência, freelancer ou uma equipe interna e continua sem respostas,
            traga o histórico do que foi feito. A conversa começa separando o que funcionou, o que
            não mudou e qual deveria ser o próximo passo.
          </p>
          <WhatsAppLink className="mt-9">Conversar sobre meu projeto</WhatsAppLink>
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
