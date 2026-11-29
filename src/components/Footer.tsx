import { ArrowUpRight, Instagram } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/afontephone/';
const LINKTREE_URL = 'https://linktr.ee/afonte_iphone';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#080808]">
      {/* Final CTA Band */}
      <div className="mx-auto max-w-[1360px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C9A45C]">
              A FONTE® iPhones
            </p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.04] text-[#F5F5F7]">
              Seu próximo Apple
              <br />
              está mais perto.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={LINKTREE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>Fale Conosco</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Instagram className="h-4 w-4 text-[#E8D3A5]" aria-hidden="true" />
              <span>@afontephone</span>
            </a>
          </div>
        </div>
      </div>

      {/* Minimalist Legal & Attribution Bar */}
      <div className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-6 py-7 text-xs text-[#F5F5F7]/45 sm:flex-row sm:items-center sm:px-10 lg:px-16">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[#F5F5F7]/70">A FONTE® iPhones</span>
            <span>Limeira — SP</span>
          </div>

          <p>
            Desenvolvido por{' '}
            <a
              href="https://newneo.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8D3A5]/80 transition-colors duration-200 hover:text-[#E8D3A5]"
            >
              NEWNEO
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
