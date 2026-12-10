import React from 'react';
import { Lock } from 'lucide-react';
import { STUDIO_INFO } from '../data/tailoringData';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => (
  <footer className="bg-[#1F1720] text-[#EADFE5] pt-12 pb-24 md:pb-10">
    <div className="max-w-6xl mx-auto px-5">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
        <div>
          <div className="font-serif text-2xl text-white">S.P. Garment</div>
          <p className="mt-2 text-sm text-[#B8A8B1] max-w-xs">
            Ladies &amp; kids tailor shop in Horampalla, Minuwangoda, since 1998.
          </p>
        </div>

        <div className="text-sm space-y-1.5">
          <a href={`tel:${STUDIO_INFO.mobileClean}`} className="block hover:text-white">
            {STUDIO_INFO.mobile} (Mobile)
          </a>
          <a href={`tel:${STUDIO_INFO.phoneClean}`} className="block hover:text-white">
            {STUDIO_INFO.phone} (Landline)
          </a>
          <a
            href={`https://wa.me/${STUDIO_INFO.whatsappRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-white"
          >
            {STUDIO_INFO.whatsapp} (WhatsApp)
          </a>
        </div>

        <div className="text-sm text-[#B8A8B1] space-y-1">
          <div>Mon – Sat: 08:30 – 17:30</div>
          <div>Sunday: 09:30 – 17:30</div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8F7F89]">
        <p>© {new Date().getFullYear()} S.P. Garment · Minuwangoda, Sri Lanka</p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
          >
            <Lock className="w-3 h-3" />
            Admin
          </button>
          <a
            href="https://cloudebase.top"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            Website by Cloudebase
          </a>
        </div>
      </div>
    </div>
  </footer>
);
