import type { Article } from "./articles";

const SITE_URL = "https://www.auditseo.com.br";
const BLOG_IMAGE_DIR = "/media/blog";

// Alt texts copied verbatim from the supplied manifest.
const ARTICLE_IMAGE_ALTS: Record<string, string> = {
  "site-indexado-sem-impressoes":
    "Dashboard escuro com gráfico de tráfego orgânico parado no zero: site indexado no Google, mas sem impressões",
  "queda-trafego-depois-redesign":
    "Gráfico de tráfego orgânico despencando após redesign de site, ao lado da nova página em tela escura",
  "chatgpt-nao-cita-meu-site":
    "Resposta de IA citando cards de concorrentes em luz dourada e um card apagado na sombra: por que o ChatGPT não cita sua empresa",
  "site-indexado-mas-ausente-em-search-ai":
    "Página de resultados do Google acesa ao lado de chat de IA vazio: site no Google, mas ausente nas IAs",
  "geo-o-que-e-o-que-nao-garante":
    "Rede de nós luminosos formando resposta de IA sobre globo escuro: o que é GEO e o que ele não garante",
  "como-ias-encontram-e-citam-fontes":
    "Documentos passando por funil luminoso até virar card de citação: como ChatGPT e Google com IA encontram fontes",
  "seo-vs-geo-vs-aeo":
    "Três caminhos dourados divergindo para pilares distintos em paisagem escura: SEO vs GEO vs AEO",
  "como-auditar-crawlers-de-ia":
    "Robôs crawlers de IA em portão de servidor, um liberado e outro barrado: OAI-SearchBot vs GPTBot",
  "como-medir-visibilidade-em-ia":
    "Dashboard com medidores e esferas luminosas de visibilidade em ChatGPT, Gemini e Perplexity",
  "como-ser-recomendado-pelo-chatgpt-como-fornecedor":
    "Lista de fornecedores recomendados por IA com um card elevado em dourado: como ser recomendado pelo ChatGPT",
  "como-aparecer-no-chatgpt":
    "Interface de chat de IA com cards de fontes citadas, um em destaque dourado: como aparecer no ChatGPT",
  "llms-txt-funciona":
    "Arquivo de texto simples em editor escuro sob lupa: llms.txt funciona para SEO ou Search AI?",
  "schema-ajuda-aparecer-no-chatgpt":
    "Blocos de dados estruturados e grafo de conhecimento alimentando resposta de IA: schema e ChatGPT",
  "como-medir-se-geo-esta-funcionando":
    "Instrumentos de medição e gráfico crescente em vidro escuro: como medir se GEO está funcionando",
  "protocolo-benchmark-search-ai":
    "Bancada de benchmark com gráficos de barras comparando marcas: protocolo AUDITSEO de Search AI",
  "o-que-e-search-intelligence":
    "Rede luminosa em forma de cérebro com lupa sobre resultados de busca: o que é Search Intelligence",
  "autoridade-de-entidade-o-que-e":
    "Nó central de entidade com sinais de confiança irradiando para nós conectados: autoridade de entidade",
  "como-estruturar-entidade-empresarial":
    "Planta arquitetônica de empresa virando grafo estruturado de entidade para Google e IAs generativas",
  "como-criar-conteudo-citavel":
    "Trecho destacado saindo da página e virando card de citação luminoso: como criar conteúdo citável",
  "google-meu-negocio-guia-completo":
    "Pin dourado sobre mapa da cidade à noite com fachada de loja: Google Business Profile e visibilidade local",
  "framework-crawl-index-retrieve-understand-trust-cite":
    "Documento atravessando seis portões luminosos em sequência: framework Crawl, Index, Retrieve, Understand, Trust, Cite",
  "core-web-vitals-guia":
    "Velocímetros e barras de carregamento em dashboard escuro: Core Web Vitals, LCP, INP e CLS",
  "checklist-seo-antes-lancar-site":
    "Site em plataforma de lançamento como foguete, com checklist ao lado: SEO antes de lançar o site",
  "migracao-site-sem-perder-seo":
    "Ponte dourada levando páginas e redirects de prédio antigo para novo: migração de site sem perder SEO",
  "conteudo-sem-trafego-atualizar-consolidar-remover":
    "Tesoura de poda em planta sobre pilha de artigos antigos: conteúdo sem tráfego, atualizar ou remover",
  "trafego-organico-estagnado-proxima-oportunidade":
    "Gráfico de tráfego em platô com caminho dourado subindo para ponto de oportunidade: tráfego estagnado",
  "agencia-seo-sao-paulo-como-escolher":
    "Skyline de São Paulo à noite com torres iluminadas e feixe de busca: agência de SEO em São Paulo",
  "como-escolher-consultoria-seo":
    "Mesa de reunião com documentos de estratégia e lupa sobre cards de candidatos: escolher consultoria de SEO",
  "agencia-seo-consultoria-ou-time-interno":
    "Três portas com brilhos dourados distintos em corredor escuro: agência, consultoria ou time interno",
  "o-que-consultoria-seo-deve-entregar":
    "Relatórios, roadmap e tablet com dashboard em mesa escura: o que uma consultoria de SEO deve entregar",
  "auditoria-seo-aplicada-auditseo":
    "Espelho refletindo dashboard de analytics com lupa ao lado: auditoria SEO aplicada na própria AUDITSEO",
  "como-mercado-brasileiro-vende-geo-search-ai":
    "Mapa do Brasil em nós luminosos com etiquetas de preço e megafone: como o mercado vende GEO e Search AI",
  "quanto-custa-consultoria-seo-geo-ia":
    "Gráficos de comparação de preços com moedas douradas e calculadora: quanto custa consultoria de SEO e GEO",
  "auditoria-seo-o-que-deve-conter":
    "Lupa sobre diagrama de estrutura de site e checklist em mesa escura: auditoria SEO, o que deve conter",
};

export type ArticleVisual = {
  src: string;
  absoluteUrl: string;
  alt: string;
  width: number;
  height: number;
};

export function getArticleVisual(article: Pick<Article, "slug" | "title">): ArticleVisual {
  const src = BLOG_IMAGE_DIR + "/" + article.slug + ".webp";
  return {
    src,
    absoluteUrl: SITE_URL + src,
    alt: ARTICLE_IMAGE_ALTS[article.slug] ?? article.title + " — AUDITSEO Search Intelligence",
    width: 1200,
    height: 630,
  };
}
