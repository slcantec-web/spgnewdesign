import React from 'react';
import { Scissors, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/tailoringData';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' },
  { href: '#enquiry', label: 'Contact' },
];

export const Header: React.FC = () => (
  <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-[#F1E2E7] supports-[backdrop-filter]:bg-white/80">
    <div className="max-w-6xl mx-auto px-5 h-full flex items-center justify-between gap-4">
      <a
        href="#top"
        className="flex items-center gap-2.5 min-w-0 group"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <span className="w-9 h-9 rounded-full bg-[#9B2C5A] text-white flex items-center justify-center shrink-0 shadow-sm shadow-[#9B2C5A]/30 group-hover:scale-105 transition-transform">
          <Scissors className="w-4 h-4" />
        </span>
        <span className="font-serif text-xl text-[#1F1720] truncate">S.P. Garment</span>
      </a>

      <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4F5A]">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="relative hover:text-[#9B2C5A] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-[#9B2C5A] after:transition-all hover:after:w-full"
          >
            {l.label}
          </a>
        ))}
      </nav>

      <a
        href={`https://wa.me/${STUDIO_INFO.whatsappRaw}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#9B2C5A] hover:bg-[#821F49] text-white text-sm font-medium transition-colors shrink-0 shadow-sm shadow-[#9B2C5A]/25"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
        <span className="sm:hidden">Chat</span>
      </a>
    </div>
  </header>
);
