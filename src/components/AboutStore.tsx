import { ArrowUpRight, MapPin } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/afontephone/';
const LINKTREE_URL = 'https://linktr.ee/afonte_iphone';

export function AboutStore() {
  return (
    <section
      id="loja"
      aria-labelledby="store-heading"
      className="relative border-t border-white/[0.08] bg-[#080808] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limeira — SP</span>
            </div>

            <h2
              id="store-heading"
              className="mt-5 text-[clamp(2.15rem,4.4vw,3.75rem)] font-medium leading-[1.06] text-[#F5F5F7]"
            >
              Uma experiência à altura das suas conquistas.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-[#F5F5F7]/70 sm:text-lg">
              A A FONTE® iPhones é referência em produtos Apple em Limeira, unindo atendimento
              consultivo, curadoria cuidadosa e presença física para transformar a escolha do seu
              próximo aparelho em um momento memorável.
            </p>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed font-light text-[#F5F5F7]/55">
              Acompanhe novidades, entregas reais e fale diretamente com a loja pelos canais
              oficiais.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Conhecer a A Fonte</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={LINKTREE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Canais oficiais
              </a>
            </div>
          </div>

          {/* Authentic brand emblem monolith (zero fabricated storefront) */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#C9A45C]/18 bg-[#0C0C0C] p-10 sm:p-14 lg:p-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(101,28,48,0.18),transparent_65%)]"
              />
              <div className="relative flex flex-col items-center text-center">
                <img
                  src="/images/logo-afonte.jpg"
                  alt="Identidade oficial A FONTE iPhones"
                  loading="lazy"
                  className="logo-blend w-full max-w-[360px] object-contain"
                />
                <div className="mt-6 h-px w-16 bg-[#C9A45C]/40" />
                <p className="mt-6 text-xs tracking-[0.24em] text-[#E8D3A5]/85">
                  LIMEIRA — SÃO PAULO
                </p>
                <p className="mt-2 text-sm font-light text-[#F5F5F7]/55">
                  Loja física especializada no universo Apple
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
