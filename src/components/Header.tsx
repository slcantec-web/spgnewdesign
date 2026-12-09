import React, { useEffect, useState } from 'react';
import { Scissors, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/tailoringData';

const links = [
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
          <span className="font-serif text-xl text-[#1F1720] truncate">S.P. Garment</span>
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

        <a
          href={`https://wa.me/${STUDIO_INFO.whatsappRaw}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#9B2C5A] hover:bg-[#821F49] text-white text-sm font-medium transition-colors shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </header>
  );
};
