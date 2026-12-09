import { Send } from "lucide-react";

export default function CommercialLeadForm({ serviceName }: { serviceName: string }) {
  return (
    <section className="bg-[#e0d3c3] px-6 py-20 text-[#11100f] md:py-28 xl:px-12">
      <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c613c]">FALE COM A AUDITSEO</span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl">Conte um pouco sobre o seu site</h2>
          <p className="mt-6 text-base leading-[1.75] text-[#11100f]/72">
            Queremos entender o momento da sua empresa antes de sugerir qualquer caminho. Preencha os dados e conte, em poucas linhas, o que você gostaria de resolver.
          </p>
          <p className="mt-5 text-sm leading-[1.7] text-[#11100f]/62">
            Lemos cada mensagem pessoalmente. Seus dados são usados para responder ao seu contato e não são compartilhados.
          </p>
        </div>
        <form id="commercial-service-lead-form" className="grid gap-5 rounded-[26px] border border-[#11100f]/10 bg-[#f4eee5] p-7 shadow-[0_18px_60px_rgba(17,16,15,0.08)] md:p-9">
          <input type="hidden" name="servico" value={serviceName} />
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-[#11100f]/82">
              Seu nome
              <input name="nome" type="text" autoComplete="name" required maxLength={120} placeholder="Como podemos chamar você?" className="rounded-xl border border-[#11100f]/14 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#8c613c]" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[#11100f]/82">
              E-mail profissional
              <input name="email" type="email" autoComplete="email" required maxLength={180} placeholder="Para enviarmos o retorno" className="rounded-xl border border-[#11100f]/14 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#8c613c]" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[#11100f]/82">
              Empresa
              <input name="empresa" type="text" autoComplete="organization" maxLength={160} placeholder="Nome da empresa" className="rounded-xl border border-[#11100f]/14 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#8c613c]" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[#11100f]/82">
              Site
              <input name="site" type="text" required maxLength={500} placeholder="Endereço do site que vamos analisar" className="rounded-xl border border-[#11100f]/14 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#8c613c]" />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-semibold text-[#11100f]/82">
            O que está acontecendo?
            <textarea name="context" rows={4} maxLength={4000} placeholder="Em poucas linhas, o que você gostaria de resolver?" className="resize-y rounded-xl border border-[#11100f]/14 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#8c613c]" />
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8c613c] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#11100f]">
              Enviar <Send size={15} />
            </button>
            <p className="text-xs leading-[1.6] text-[#11100f]/58">Ao enviar, você autoriza a AUDITSEO a entrar em contato sobre esta solicitação.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
