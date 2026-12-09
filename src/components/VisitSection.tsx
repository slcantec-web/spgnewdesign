import React from 'react';
import { MapPin, Phone, Smartphone, MessageCircle, ExternalLink } from 'lucide-react';
import { STUDIO_INFO } from '../data/tailoringData';
import { getOpenStatus } from '../utils/openStatus';
import { Reveal } from './Reveal';

export const VisitSection: React.FC = () => {
  const { isOpen, today } = getOpenStatus();

  return (
    <section id="visit" className="py-16 md:py-24 page-pattern">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal>
          <div className="max-w-xl mb-10">
            <h2 className="text-3xl sm:text-4xl text-[#1F1720]">Visit the shop</h2>
            <p className="mt-3 text-[#5E4F5A]">
              Walk in during opening hours and we'll take your measurements on the spot.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-6">
          <Reveal from="left">
            <div className="space-y-6">
              <div className="rounded-3xl border border-[#F1E2E7] bg-white/90 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl text-[#1F1720]">Opening hours</h3>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                      isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-[#F7E3E9] text-[#7A4A5C]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isOpen ? 'bg-emerald-500' : 'bg-[#B98A9B]'
                      }`}
                    />
                    {isOpen ? 'Open now' : 'Closed'}
                  </span>
                </div>
                <ul className="divide-y divide-[#F6EAEE]">
                  {STUDIO_INFO.hours.map((h) => (
                    <li
                      key={h.day}
                      className={`flex justify-between py-2 text-sm ${
                        h.day === today ? 'text-[#9B2C5A] font-semibold' : 'text-[#5E4F5A]'
                      }`}
                    >
                      <span>{h.day}</span>
                      <span className="font-mono text-xs sm:text-sm">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-[#1F1720] text-white p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E58AB0] shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed text-[#EADFE5]">{STUDIO_INFO.address}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={`tel:${STUDIO_INFO.mobileClean}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-sm transition-colors"
                  >
                    <Smartphone className="w-4 h-4" />
                    {STUDIO_INFO.mobile}
                  </a>
                  <a
                    href={`tel:${STUDIO_INFO.phoneClean}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {STUDIO_INFO.phone}
                  </a>
                  <a
                    href={`https://wa.me/${STUDIO_INFO.whatsappRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-[#0B2A16] font-medium text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal from="right" delay={0.1}>
            <div className="rounded-3xl overflow-hidden border border-[#F1E2E7] flex flex-col min-h-[360px] bg-white">
              <iframe
                src={STUDIO_INFO.mapEmbedUrl}
                className="w-full flex-1 min-h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="S.P. Garment location map"
              />
              <a
                href={STUDIO_INFO.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 bg-[#9B2C5A] hover:bg-[#821F49] text-white text-sm font-medium transition-colors"
              >
                Get directions on Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
