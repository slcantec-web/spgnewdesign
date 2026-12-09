import React from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { STUDIO_INFO } from '../data/tailoringData';

const itemClass =
  'flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium text-[#1F1720] active:bg-[#FFF0F4]';

export const MobileBottomBar: React.FC = () => (
  <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-[#F1E2E7] pb-[env(safe-area-inset-bottom)]">
    <div className="grid grid-cols-3">
      <a href={`tel:${STUDIO_INFO.mobileClean}`} className={itemClass}>
        <Phone className="w-5 h-5 text-[#9B2C5A]" />
        Call
      </a>
      <a
        href={`https://wa.me/${STUDIO_INFO.whatsappRaw}`}
        target="_blank"
        rel="noopener noreferrer"
        className={itemClass}
      >
        <MessageCircle className="w-5 h-5 text-[#25D366]" />
        WhatsApp
      </a>
      <a href={STUDIO_INFO.mapsDirectUrl} target="_blank" rel="noopener noreferrer" className={itemClass}>
        <MapPin className="w-5 h-5 text-[#9B2C5A]" />
        Directions
      </a>
    </div>
  </div>
);
