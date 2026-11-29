import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  isPastHero: boolean;
}

const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'iPhones', href: '#iphones' },
  { label: 'Ecossistema Apple', href: '#ecossistema' },
  { label: 'A Loja', href: '#loja' },
] as const;

const CONTACT_URL = 'https://linktr.ee/afonte_iphone';

export function Header({ isPastHero }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300 ease-out ${
          isPastHero
            ? 'border-b border-[#C9A45C]/18 bg-[#080808]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1360px] items-center justify-between px-6 sm:px-10 lg:px-16">
          {/* 3D Logo with real alpha transparency */}
          <a
            href="#inicio"
            aria-label="A FONTE iPhones — Voltar ao início"
            className="flex items-center py-1 transition-opacity duration-200 hover:opacity-90"
          >
            <img
              src="/images/logo-afonte-header.png"
              alt="A FONTE iPhones"
              className="h-9 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:h-10"
            />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden items-center gap-9 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-normal tracking-[0.01em] text-[#F5F5F7]/80 transition-colors duration-200 hover:text-[#E8D3A5]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline hidden md:inline-flex"
            >
              Fale Conosco
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label="Abrir menu"
              tabIndex={menuOpen ? -1 : 0}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080808]/60 text-[#F5F5F7] transition-[transform,border-color] duration-150 active:scale-95 md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer — single container entrance, no item stagger delay */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 bg-[#080808] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          menuOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
      >
        <div className="flex h-[74px] items-center justify-between border-b border-white/[0.08] px-6">
          <img
            src="/images/logo-afonte-header.png"
            alt="A FONTE iPhones"
            className="h-9 w-auto object-contain"
          />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Fechar menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F5F5F7] transition-transform duration-150 active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex flex-col justify-between px-6 py-10">
          <div className="flex flex-col divide-y divide-white/[0.07]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-5 font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[#F5F5F7] transition-colors duration-200 hover:text-[#E8D3A5]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3">
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full"
            >
              Fale Conosco
            </a>
            <a
              href="https://www.instagram.com/afontephone/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-secondary w-full"
            >
              Instagram @afontephone
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
