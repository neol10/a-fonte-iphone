const PILLARS = [
  {
    title: 'Produtos originais Apple',
    description:
      'Procedência e cuidado em cada aparelho entregue, com atendimento transparente do primeiro contato ao pós-venda.',
  },
  {
    title: 'Seu usado vale dinheiro',
    description:
      'Avaliação justa do seu aparelho atual para facilitar a conquista do seu próximo Apple.',
  },
  {
    title: 'Parcelamento em até 18x',
    description:
      'Condições facilitadas pensadas para aproximar você do modelo ideal com tranquilidade.',
  },
  {
    title: 'Loja física em Limeira',
    description:
      'Atendimento presencial, proximidade e a segurança de conversar diretamente com especialistas.',
  },
] as const;

export function BrandPillars() {
  return (
    <section
      aria-labelledby="pillars-heading"
      className="relative border-t border-white/[0.08] bg-[#0D0D0D] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Headline + Editorial Stat */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#C9A45C]">
                Diferenciais A FONTE®
              </p>
              <h2
                id="pillars-heading"
                className="mt-4 text-[clamp(2.15rem,4.2vw,3.6rem)] font-medium leading-[1.06] text-[#F5F5F7]"
              >
                Mais do que comprar.
                <br />
                Uma experiência.
              </h2>
            </div>

            {/* Heroic editorial number — 10 mil+ */}
            <div className="mt-14 border-t border-[#C9A45C]/25 pt-10 lg:mt-20">
              <p className="font-[var(--font-display)] text-[clamp(3.75rem,7.5vw,6.25rem)] font-medium leading-none tracking-[-0.04em] text-[#E8D3A5] tabular-nums">
                10 mil+
              </p>
              <p className="mt-3 text-lg font-light text-[#F5F5F7]/85 sm:text-xl">
                Sonhos realizados.
              </p>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#F5F5F7]/45">
                Histórico construído com milhares de clientes atendidos em Limeira e região.
              </p>
            </div>
          </div>

          {/* Right column: Refined typographic list (no generic icon cards) */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="grid gap-3 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-10"
                >
                  <h3 className="text-xl font-medium text-[#F5F5F7] sm:col-span-5 sm:text-[1.35rem]">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed font-light text-[#F5F5F7]/65 sm:col-span-7">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[11px] leading-relaxed text-[#F5F5F7]/40">
              Condições comerciais e opções de parcelamento sujeitas à confirmação no atendimento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
