import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const structureImages = [
  {
    src: "/media/estrutura/estrutura-01-recepcao.webp",
    alt: "Recepção mostrada na seção Nossa Estrutura da apresentação institucional da AUDITSEO",
    title: "Recepção",
  },
  {
    src: "/media/estrutura/estrutura-02-sala-reuniao.webp",
    alt: "Ambiente de reunião mostrado na apresentação institucional da AUDITSEO",
    title: "Sala de reunião",
  },
  {
    src: "/media/estrutura/estrutura-03-sala-trabalho.webp",
    alt: "Sala de trabalho mostrada na apresentação institucional da AUDITSEO",
    title: "Sala de trabalho",
  },
  {
    src: "/media/estrutura/estrutura-04-area-convivencia.webp",
    alt: "Área de convivência mostrada na apresentação institucional da AUDITSEO",
    title: "Área de convivência",
  },
  {
    src: "/media/estrutura/estrutura-05-escritorio.webp",
    alt: "Ambiente de escritório mostrado na apresentação institucional da AUDITSEO",
    title: "Escritório",
  },
];

export default function StructureGallery() {
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: -1 | 1) => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    gallery.scrollBy({
      left: direction * Math.max(300, gallery.clientWidth * 0.78),
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-labelledby="structure-gallery-title"
      className="overflow-hidden px-6 py-20 md:py-24 xl:px-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b28453]">
              NOSSA ESTRUTURA
            </span>
            <h2
              id="structure-gallery-title"
              className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] md:text-5xl"
            >
              Um olhar sobre os ambientes da AUDITSEO.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-[1.8] text-[#f8f8f8]/65 md:text-base">
              Fotografias extraídas da seção “Nossa Estrutura” da apresentação institucional da AUDITSEO.
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Ver imagens anteriores"
              onClick={() => scrollGallery(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b28453]/35 text-[#e0d3c3] transition-colors hover:border-[#b28453] hover:bg-[#b28453]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b28453]"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              aria-label="Ver próximas imagens"
              onClick={() => scrollGallery(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b28453]/35 text-[#e0d3c3] transition-colors hover:border-[#b28453] hover:bg-[#b28453]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b28453]"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        <div
          ref={galleryRef}
          tabIndex={0}
          aria-label="Galeria horizontal da estrutura da AUDITSEO"
          className="structure-gallery-scroll mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b28453]"
        >
          {structureImages.map((item) => (
            <figure
              key={item.src}
              className="group w-[84%] max-w-[500px] flex-none snap-start overflow-hidden rounded-[24px] border border-[#b28453]/24 bg-[#171614] sm:w-[62%] lg:w-[42%]"
            >
              <div className="overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </div>
              <figcaption className="px-5 py-4">
                <span className="block text-base font-semibold text-[#f8f8f8]">
                  {item.title}
                </span>
                <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#b28453]">
                  AUDITSEO
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
