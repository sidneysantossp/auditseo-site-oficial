import { ArrowRight, Bot, CheckCircle2, FileSearch2, Network, Search, ShieldCheck, Sparkles, Target } from "lucide-react";
import Header from "./Header";
import SiteFooter from "./SiteFooter";
import CommercialLeadForm from "./CommercialLeadForm";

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

export const geoIaFaqs = [
  { question: "GEO substitui o SEO?", answer: "Não. GEO depende de uma base sólida de SEO. Acessibilidade, rastreamento, indexação, conteúdo e autoridade continuam importantes. Nós tratamos GEO como uma camada adicional de descoberta e consideração em interfaces generativas." },
  { question: "Como sei se minha empresa aparece no ChatGPT?", answer: "Você pode testar perguntas por conta própria, mas as respostas variam. Em uma auditoria GEO, definimos perguntas representativas, registramos plataforma, data, menções, citações, concorrentes e fontes para comparar os resultados de forma organizada." },
  { question: "Quanto tempo leva para ver resultado?", answer: "Ajustes no site podem ter efeitos em prazos diferentes. Ganhar presença consistente também depende de conteúdo, fontes externas e reputação. Não prometemos um prazo universal." },
  { question: "Funciona para AI Overviews do Google?", answer: "A análise pode incluir AI Overviews e outras experiências de busca generativa, quando estão disponíveis para o mercado e as consultas avaliadas. Não garantimos que uma página será selecionada como fonte." },
  { question: "Vocês usam alguma ferramenta própria?", answer: "Combinamos um processo de testes e análise com ferramentas de mercado. O ponto central é a qualidade do conjunto de perguntas, da classificação e da interpretação dos resultados." },
  { question: "Preciso fazer isso agora?", answer: "Depende do seu mercado e da forma como seus clientes pesquisam fornecedores. Se as interfaces de IA já participam da comparação, vale medir sua presença. Se a base do site ainda é frágil, recomendamos começar pela auditoria SEO." },
];

const scenarios = [
  ["Sua empresa não aparece", "Seus clientes perguntam às IAs sobre fornecedores do seu mercado, mas sua marca não entra na lista de opções.", "/blog/chatgpt-nao-cita-meu-site"],
  ["A IA descreve sua empresa de forma errada", "Serviços, especialidades, público ou contexto aparecem incompletos ou inconsistentes nas respostas.", "/blog/como-estruturar-entidade-empresarial"],
  ["Concorrentes aparecem no seu lugar", "Outras empresas são citadas com frequência em perguntas comerciais relevantes para o seu mercado.", "/blog/chatgpt-nao-cita-meu-site"],
  ["Você não sabe o que medir", "Há testes isolados, mas falta um baseline para acompanhar presença, descrição da marca e fontes ao longo do tempo.", "/blog/como-medir-visibilidade-em-ia"],
];

const deliverables = [
  ["Mapa de presença", "Em quais perguntas e ferramentas a empresa aparece, em quais não aparece e em que contexto."],
  ["Como a IA descreve sua empresa", "Identificamos se a descrição está correta, incompleta ou errada."],
  ["Quem aparece no seu lugar", "Concorrentes citados e fontes que sustentam as menções e recomendações observadas."],
  ["Clareza de marca e conteúdo", "Revisão de informações, páginas e conteúdos para explicar com clareza quem é a empresa, o que faz e para quem."],
  ["Fontes externas e reputação", "Oportunidades de presença em fontes relevantes do setor, diretórios, avaliações e parcerias reais."],
  ["Plano de ação priorizado", "Ajustes no site, conteúdo e presença externa, organizados por impacto, esforço e dependências."],
];

const principles = [
  "Não prometemos que uma plataforma de terceiros citará ou recomendará sua marca.",
  "Não tratamos schema, llms.txt ou uma alteração em robots.txt como solução isolada de GEO.",
  "Não transformamos uma pergunta favorável ao cliente em prova de Share of Voice.",
  "Não chamamos um framework da AUDITSEO de fator oficial do Google ou da OpenAI.",
];

const authorityLinks = [
  ["Como entrar nas recomendações do ChatGPT como fornecedor", "/blog/como-ser-recomendado-pelo-chatgpt-como-fornecedor", "Fonte citada e fornecedor considerado são resultados diferentes. Este guia mostra como diagnosticamos essa diferença."],
  ["Por que o ChatGPT mostra seu concorrente e não você?", "/blog/chatgpt-nao-cita-meu-site", "Um playbook competitivo para separar citação, menção, recomendação, entidade, intenção, evidência e fontes externas."],
  ["Como medir visibilidade em ChatGPT, Gemini e Perplexity", "/blog/como-medir-visibilidade-em-ia", "Prompts congelados, repetição e métricas separadas para evitar transformar variabilidade em falsa certeza ou depender de prints isolados."],
];

export default function CompanyGeoIaPageV2() {
  return (
    <div className="min-h-screen bg-[#11100f] text-[#f8f8f8]">
      <Header onNavClick={navigateTo} activeSection="geo-ia" />
      <main>
        <section className="relative overflow-hidden px-6 pb-20 pt-[132px] md:pb-28 md:pt-[160px] xl:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_22%,rgba(178,132,83,0.2),transparent_34%)]" />
          <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-[#b28453]">SEO PARA IA E GEO</span>
              <h1 className="mt-6 max-w-4xl font-display text-[46px] font-bold leading-[1.02] tracking-[-0.045em] sm:text-[60px] md:text-[74px]">
                Quando alguém pergunta à IA sobre o seu mercado, sua empresa aparece?
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-[1.72] text-[#f8f8f8]/74 md:text-xl">
                Cada vez mais clientes pesquisam no ChatGPT, no Gemini e nos resumos de IA do Google antes de decidir. Nós ajudamos sua empresa a ser encontrada, entendida e citada nessas respostas, com uma consultoria de SEO para IA baseada em dados, não em promessas.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="#form-contato-comercial" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#b28453] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#e0d3c3] hover:text-[#11100f]">
                  Quero saber como minha empresa aparece <ArrowRight size={15} />
                </a>
                <a href="#o-que-e-geo" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#b28453]/38 px-7 py-4 text-sm font-bold transition-colors hover:border-[#b28453] hover:text-[#b28453]">
                  Entender o que é GEO
                </a>
              </div>
              <p className="mt-5 max-w-2xl text-xs leading-[1.65] text-[#f8f8f8]/46">
                Nenhuma otimização garante menção, citação ou recomendação por ChatGPT, Gemini, AI Overviews ou outra plataforma de terceiros.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[30px] border border-[#b28453]/28 bg-[linear-gradient(145deg,rgba(31,30,28,0.97),rgba(13,13,12,0.99))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.38)]">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#b28453]">CADEIA DE DIAGNÓSTICO</span>
                <div className="mt-6 space-y-3">
                  {["Crawl", "Index", "Retrieve", "Understand", "Trust", "Cite", "Consider", "Convert"].map((item, index) => (
                    <div key={item} className="flex items-center gap-4 rounded-[16px] border border-[#b28453]/14 bg-white/[0.025] px-4 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#b28453]/10 font-mono text-[10px] font-bold text-[#b28453]">{String(index + 1).padStart(2, "0")}</span>
                      <span className="font-display text-base font-bold">{item}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm leading-[1.7] text-[#e0d3c3]/70">Framework operacional AUDITSEO. Não representa uma sequência oficial de ranking de Google, OpenAI ou outra plataforma.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="o-que-e-geo" className="bg-[#e0d3c3] px-6 py-20 text-[#11100f] md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c613c]">RESPOSTA DIRETA</span>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] md:text-5xl">O que é GEO (e por que não é mágica)</h2>
              </div>
              <div className="space-y-5 text-base leading-[1.82] text-[#2a2927]/78 md:text-lg">
                <p>GEO é a sigla para Generative Engine Optimization: o trabalho de preparar sua presença digital para que sistemas de IA consigam encontrar, entender e eventualmente citar informações confiáveis sobre sua empresa.</p>
                <p>Na prática, nós investigamos três questões: a IA consegue encontrar informações sobre você? Entende quem você é e o que oferece? Encontra fontes e evidências para confiar no que diz?</p>
                <p>Não existe botão secreto. O trabalho passa por conteúdo útil, estrutura clara, informações consistentes e reputação verificável. GEO amplia o SEO; não o substitui.</p>
                <div className="border-t border-[#11100f]/10 pt-5 text-sm leading-[1.8]">
                  <p className="font-semibold">Para aprofundar:</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                    <a href="/blog/geo-o-que-e-o-que-nao-garante" className="font-semibold text-[#8c613c] underline-offset-4 hover:underline">O que GEO pode e não pode garantir</a>
                    <a href="/blog/como-aparecer-no-chatgpt" className="font-semibold text-[#8c613c] underline-offset-4 hover:underline">Como aparecer no ChatGPT</a>
                    <a href="/blog/schema-ajuda-aparecer-no-chatgpt" className="font-semibold text-[#8c613c] underline-offset-4 hover:underline">Schema e presença em IA</a>
                    <a href="/blog/como-medir-visibilidade-em-ia" className="font-semibold text-[#8c613c] underline-offset-4 hover:underline">Como medir visibilidade em IA</a>
                    <a href="/estudos-busca-ia" className="font-semibold text-[#8c613c] underline-offset-4 hover:underline">Estudos sobre busca e IA</a>
                    <a href="/solucoes/geo-ia-readiness" className="font-semibold text-[#8c613c] underline-offset-4 hover:underline">Generative Search Readiness</a>
                    <a href="/consultoria-seo" className="font-semibold text-[#8c613c] underline-offset-4 hover:underline">Consultoria SEO</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#11100f] px-6 py-20 md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-4xl">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">QUANDO ESSA CONSULTORIA FAZ SENTIDO</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] md:text-5xl">Problemas que não deveriam ser reduzidos a “precisamos fazer GEO”.</h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {scenarios.map(([title, text, href], index) => (
                <a key={title} href={href} className="group rounded-[24px] border border-[#b28453]/20 bg-[#171614] p-8 transition-all hover:-translate-y-1 hover:border-[#b28453]/52">
                  <span className="font-mono text-[10px] font-bold text-[#b28453]">0{index + 1}</span>
                  <h3 className="mt-5 font-display text-2xl font-bold leading-[1.15]">{title}</h3>
                  <p className="mt-4 text-sm leading-[1.75] text-[#f8f8f8]/65">{text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#e0d3c3] group-hover:text-[#b28453]">Ver diagnóstico <ArrowRight size={14} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section  className="bg-[#e0d3c3] px-6 py-20 text-[#11100f] md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-4xl">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c613c]">SE VOCÊ PESQUISOU “AGÊNCIA DE SEO COM GEO”</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] md:text-5xl">Antes de escolher o fornecedor, descubra qual problema você está realmente comprando a solução.</h2>
              <p className="mt-6 max-w-3xl text-base leading-[1.78] text-[#2a2927]/76 md:text-lg">A expressão “agência de SEO com GEO” descreve uma busca legítima de mercado, mas não define escopo. Duas empresas podem vender GEO e entregar trabalhos completamente diferentes.</p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {[
                [Search, "SEO e descoberta", "Rastreamento, indexação, arquitetura, páginas por intenção, autoridade e demanda orgânica continuam sendo a fundação."],
                [Bot, "Search AI e consideração", "Medição de prompts, elegibilidade, representação da entidade, citações, menções e entrada na shortlist comercial."],
                [Target, "Search Intelligence", "Integra as duas frentes e prioriza o gargalo empresarial antes de prescrever a disciplina ou o canal."],
              ].map(([Icon, title, text]) => {
                const IconComponent = Icon as typeof Search;
                return <article key={String(title)} className="rounded-[22px] border border-[#11100f]/10 bg-[#f4eee5] p-7"><IconComponent size={20} className="text-[#8c613c]" /><h3 className="mt-5 font-display text-2xl font-bold">{String(title)}</h3><p className="mt-4 text-sm leading-[1.72] text-[#2a2927]/74">{String(text)}</p></article>;
              })}
            </div>
            <div className="mt-10 rounded-[24px] border border-[#11100f]/10 bg-[#11100f] p-8 text-[#f8f8f8] md:p-10">
              <p className="font-display text-2xl font-bold leading-[1.35] md:text-3xl">A AUDITSEO é uma consultoria de Search Intelligence. Podemos recomendar SEO técnico, arquitetura editorial, Entity Authority ou Generative Search Readiness — mas a disciplina vem depois do diagnóstico.</p>
              <a href="/blog/como-escolher-consultoria-seo" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#b28453] hover:text-[#e0d3c3]">Ver critérios para escolher uma consultoria <ArrowRight size={14} /></a>
            </div>
          </div>
        </section>

        <section className="bg-[#11100f] px-6 py-20 md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">O QUE VOCÊ RECEBE</span>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl">O que vem na auditoria GEO</h2>
                <p className="mt-6 text-base leading-[1.75] text-[#f8f8f8]/64">Você recebe um retrato organizado da presença atual, das fontes e dos pontos que merecem atenção. O escopo é definido conforme os mercados, produtos e perguntas que importam para sua empresa.</p>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {deliverables.map(([title, text], index) => (
                  <article key={title} className="rounded-[22px] border border-[#b28453]/18 bg-[#171614] p-7">
                    <span className="font-mono text-[10px] font-bold text-[#b28453]">0{index + 1}</span>
                    <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
                    <p className="mt-3 text-sm leading-[1.72] text-[#f8f8f8]/62">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#e0d3c3] px-6 py-20 text-[#11100f] md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-4xl">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c613c]">BASE PÚBLICA</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl">Você pode avaliar nosso raciocínio antes de contratar.</h2>
              <p className="mt-6 max-w-3xl text-base leading-[1.75] text-[#2a2927]/74 md:text-lg">A tese comercial precisa sobreviver fora da reunião. Por isso publicamos o método, as limitações e os playbooks que sustentam esta solução.</p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {authorityLinks.map(([title, href, text]) => (
                <a key={href} href={href} className="group rounded-[22px] border border-[#11100f]/10 bg-[#f4eee5] p-7 transition-transform hover:-translate-y-1">
                  <FileSearch2 size={20} className="text-[#8c613c]" />
                  <h3 className="mt-5 font-display text-2xl font-bold leading-[1.18]">{title}</h3>
                  <p className="mt-4 text-sm leading-[1.72] text-[#2a2927]/72">{text}</p>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#8c613c]">Ler documento <ArrowRight size={14} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#11100f] px-6 py-20 md:py-28 xl:px-12">
          <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">LIMITES E INTEGRIDADE</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl">O que não entra na proposta.</h2>
            </div>
            <div className="space-y-4">
              {principles.map((item) => (
                <div key={item} className="flex gap-4 rounded-[18px] border border-[#b28453]/18 bg-[#171614] p-5">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#b28453]" />
                  <p className="text-sm leading-[1.72] text-[#f8f8f8]/70">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

                <section className="bg-[#e0d3c3] px-6 py-20 text-[#11100f] md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1120px]">
            <div className="rounded-[28px] border border-[#11100f]/10 bg-[#f4eee5] p-8 md:p-10">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c613c]">INVESTIMENTO</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08]">Como funciona o investimento</h2>
              <p className="mt-6 text-base leading-[1.8] text-[#11100f]/72">
                A auditoria GEO é um projeto fechado, com escopo, prazo e valor definidos antes de começar. O investimento depende do número de mercados, produtos e perguntas analisadas. O acompanhamento contínuo pode entrar na consultoria SEO ou ser contratado separadamente.
              </p>
              <div className="mt-6 flex flex-wrap gap-5">
                <a href="/consultoria-seo" className="inline-flex items-center gap-2 text-sm font-bold text-[#8c613c] hover:text-[#11100f]">Conheça a consultoria SEO <ArrowRight size={14} /></a>
                <a href="/auditoria-seo" className="inline-flex items-center gap-2 text-sm font-bold text-[#8c613c] hover:text-[#11100f]">Conheça a auditoria SEO <ArrowRight size={14} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#11100f] px-6 py-20 md:py-28 xl:px-12">
          <div className="mx-auto max-w-[980px]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">PERGUNTAS FREQUENTES</span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl">Perguntas frequentes sobre GEO e SEO para IA</h2>
            <div className="mt-10 space-y-4">
              {geoIaFaqs.map((faq) => (
                <details key={faq.question} className="rounded-[18px] border border-[#b28453]/18 bg-[#171614] px-6 py-5 open:border-[#b28453]/45">
                  <summary className="cursor-pointer list-none font-display text-lg font-bold">{faq.question}</summary>
                  <p className="mt-4 border-t border-[#b28453]/12 pt-4 text-sm leading-[1.75] text-[#f8f8f8]/68">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#e0d3c3] px-6 py-20 text-[#11100f] md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1120px] rounded-[28px] border border-[#11100f]/10 bg-[#f4eee5] p-8 md:p-10">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c613c]">QUEM ESTÁ POR TRÁS DA AUDITSEO</span>
            <h2 className="mt-5 font-display text-3xl font-bold">Uma consultoria próxima, com responsabilidade especializada.</h2>
            <p className="mt-5 max-w-4xl text-base leading-[1.8] text-[#11100f]/72">
              Somos uma consultoria de SEO fundada por Sidney Santos, com base em São Paulo. Trabalhamos com poucos clientes ao mesmo tempo para acompanhar cada projeto de perto. Os diagnósticos e as recomendações passam por revisão especializada, não por um relatório automatizado.
            </p>
            <a href="/autor/sidney-santos" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#8c613c] hover:text-[#11100f]">Conheça a AUDITSEO <ArrowRight size={14} /></a>
          </div>
        </section>

        <section className="bg-[#11100f] px-6 py-20 md:py-28 xl:px-12">
          <div className="mx-auto max-w-[1120px] rounded-[30px] border border-[#b28453]/28 bg-[linear-gradient(145deg,rgba(31,30,28,0.97),rgba(13,13,12,0.99))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.34)] md:p-12">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">PRÓXIMO PASSO</span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl">Vamos descobrir o que a IA diz sobre sua empresa?</h2>
            <p className="mt-6 max-w-3xl text-base leading-[1.75] text-[#f8f8f8]/68 md:text-lg">
              Em uma conversa inicial, mostramos alguns testes com perguntas do seu mercado e explicamos o que eles revelam. Sem compromisso.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#form-contato-comercial" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#b28453] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#e0d3c3] hover:text-[#11100f]">Quero saber como minha empresa aparece <ArrowRight size={15} /></a>
              <a href="/consultoria-seo" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#b28453]/35 px-7 py-4 text-sm font-bold text-[#e0d3c3] hover:border-[#b28453] hover:text-[#b28453]">Ver consultoria SEO</a>
            </div>
          </div>
        </section>

        <section className="bg-[#e0d3c3] px-6 py-16 text-[#11100f] xl:px-12">
          <div className="mx-auto max-w-[1120px] rounded-[24px] border border-[#11100f]/10 bg-[#f4eee5] p-8 md:p-10">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8c613c]">OUTRAS FRENTES DE SEO</span>
            <p className="mt-4 text-base leading-[1.75] text-[#11100f]/72">GEO depende de uma base sólida. Quando o problema está no SEO tradicional, começamos por identificar e corrigir essa fundação.</p>
            <div className="mt-5 flex flex-wrap gap-5">
              <a href="/auditoria-seo" className="inline-flex items-center gap-2 text-sm font-bold text-[#8c613c] hover:text-[#11100f]">Auditoria SEO <ArrowRight size={14} /></a>
              <a href="/consultoria-seo" className="inline-flex items-center gap-2 text-sm font-bold text-[#8c613c] hover:text-[#11100f]">Consultoria SEO <ArrowRight size={14} /></a>
            </div>
          </div>
        </section>
        <div id="form-contato-comercial" className="scroll-mt-24">
          <CommercialLeadForm serviceName="Consultoria GEO e SEO para IA" />
        </div>
      </main>
      <SiteFooter onNavigate={navigateTo} />
    </div>
  );
}
