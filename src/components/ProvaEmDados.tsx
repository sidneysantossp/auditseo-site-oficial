import { partnerCases } from "./partnerCases";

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

export default function ProvaEmDados({
  id = "resultados",
}: {
  id?: string;
}) {
  return (
      <section id={id} className="scroll-mt-24 bg-[#e0d3c3] py-20 text-[#11100f] md:py-28">
        <div className="container mx-auto max-w-[1320px] px-6 xl:px-12">
          <SectionIntro
            light
            eyebrow="Prova em dados"
            title="Resultados de projetos executados com agências parceiras"
            description="Prints do Google Search Console de clientes atendidos via parceria white-label. Nomes preservados por confidencialidade."
          />
          <div className="mt-12 space-y-6 md:mt-16 md:space-y-8">
            {partnerCases.map((item) => (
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
  );
}
