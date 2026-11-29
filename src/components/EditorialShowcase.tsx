import { ArrowUpRight } from 'lucide-react';

const LINKTREE_URL = 'https://linktr.ee/afonte_iphone';

export function EditorialShowcase() {
  return (
    <section
      id="ecossistema"
      aria-labelledby="showcase-heading"
      className="relative bg-[#080808] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16">
        {/* Editorial section header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#C9A45C]">
            Ecossistema Apple
          </p>
          <h2
            id="showcase-heading"
            className="mt-4 text-[clamp(2.15rem,4.5vw,3.9rem)] font-medium leading-[1.05] text-[#F5F5F7]"
          >
            Encontre o extraordinário.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed font-light text-[#F5F5F7]/65 sm:text-lg">
            Uma curadoria dedicada a quem busca a experiência original Apple em cada detalhe — do
            smartphone que acompanha sua rotina às ferramentas de criação e produtividade.
          </p>
        </div>

        {/* Lead editorial piece — iPhone */}
        <article
          id="iphones"
          className="editorial-figure mt-16 border-t border-white/[0.08] pt-12 sm:mt-20 lg:mt-24"
        >
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="overflow-hidden bg-[#111111] lg:col-span-8">
              <img
                src="/images/hero-final-desktop.jpg"
                alt="Representação conceitual de iPhone em acabamento vinho profundo sobre pedestal dourado"
                loading="lazy"
                className="editorial-media aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between lg:col-span-4 lg:pb-2">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#C9A45C]">Destaque</p>
                <h3 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.08] text-[#F5F5F7]">
                  iPhone
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed font-light text-[#F5F5F7]/68">
                  O ícone que une design preciso, câmera extraordinária e longevidade. Consulte os
                  modelos e acabamentos disponíveis diretamente com nossa equipe.
                </p>
              </div>

              <div className="mt-8 flex flex-col items-start gap-4">
                <a
                  href={LINKTREE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#E8D3A5] transition-colors duration-200 hover:text-[#F5F5F7]"
                >
                  <span>Consultar disponibilidade</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="text-[11px] leading-relaxed text-[#F5F5F7]/40">
                  Imagem conceitual demonstrativa. Disponibilidade de linhas e cores sujeita à
                  consulta na loja.
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary asymmetric editorial diptych — MacBook & iPad */}
        <div className="mt-20 grid gap-16 border-t border-white/[0.08] pt-14 md:grid-cols-2 md:gap-12 lg:mt-24 lg:gap-16">
          <article className="editorial-figure flex flex-col">
            <div className="overflow-hidden bg-[#111111]">
              <img
                src="/images/showcase-macbook.jpg"
                alt="Referência visual demonstrativa de MacBook em estúdio escuro"
                loading="lazy"
                className="editorial-media aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-7 flex items-baseline justify-between gap-4">
              <h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium text-[#F5F5F7]">
                MacBook
              </h3>
              <span className="text-xs tracking-[0.16em] text-[#C9A45C]/90">
                Performance &amp; Design
              </span>
            </div>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed font-light text-[#F5F5F7]/65">
              Potência silenciosa, acabamento refinado e integração natural com todo o seu
              ecossistema Apple.
            </p>
            <p className="mt-4 text-[11px] text-[#F5F5F7]/38">
              Referência visual demonstrativa.
            </p>
          </article>

          <article className="editorial-figure flex flex-col md:mt-14">
            <div className="overflow-hidden bg-[#111111]">
              <img
                src="/images/showcase-ipad.jpg"
                alt="Referência visual demonstrativa de iPad em estúdio escuro"
                loading="lazy"
                className="editorial-media aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-7 flex items-baseline justify-between gap-4">
              <h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium text-[#F5F5F7]">
                iPad
              </h3>
              <span className="text-xs tracking-[0.16em] text-[#C9A45C]/90">
                Versatilidade Editorial
              </span>
            </div>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed font-light text-[#F5F5F7]/65">
              Leveza, precisão e liberdade criativa para estudar, apresentar projetos ou criar em
              qualquer lugar.
            </p>
            <p className="mt-4 text-[11px] text-[#F5F5F7]/38">
              Referência visual demonstrativa.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
