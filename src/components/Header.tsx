import React, { useEffect, useState } from 'react';
import { Scissors, MessageCircle, Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/tailoringData';

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' },
  { href: '#enquiry', label: 'Contact' },
];

function smoothScrollTo(href: string) {
  if (href === '#top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const id = href.replace('#', '');
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-16 transition-shadow duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#F1E2E7] shadow-sm'
          : 'bg-white/90 backdrop-blur border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-full flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 min-w-0"
          onClick={(e) => {
            e.preventDefault();
            smoothScrollTo('#top');
          }}
        >
          <span className="w-9 h-9 rounded-full bg-[#9B2C5A] text-white flex items-center justify-center shrink-0">
            <Scissors className="w-4 h-4" />
          </span>
          <span className="flex flex-col min-w-0">
            <span className="font-serif text-xl leading-tight text-[#1F1720] truncate">S.P. Garment</span>
            <span className="text-[10px] leading-tight uppercase tracking-[0.18em] text-[#9B2C5A]">
              Since 1998
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5E4F5A]">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-[#9B2C5A] transition-colors"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo(l.href);
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
        <a
          aria-label="WhatsApp"
          href={`https://wa.me/${STUDIO_INFO.whatsappRaw}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#9B2C5A] hover:bg-[#821F49] text-white text-sm font-medium transition-colors shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <button
          type="button"
          className="md:hidden w-10 h-10 rounded-full border border-[#E8CFD7] bg-white text-[#9B2C5A] flex items-center justify-center"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden absolute top-16 inset-x-0 bg-white border-b border-[#F1E2E7] shadow-lg px-5 py-2"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block py-3 text-base font-medium text-[#1F1720] border-b border-[#F1E2E7] last:border-b-0"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                smoothScrollTo(l.href);
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
