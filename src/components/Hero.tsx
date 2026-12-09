import React from 'react';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import { STUDIO_INFO } from '../data/tailoringData';
import { useCustomImages } from '../services/imageManager';
import { buildResponsiveImage } from '../utils/imageOptim';
import { getOpenStatus } from '../utils/openStatus';

export const Hero: React.FC = () => {
  const { getImage } = useCustomImages();
  const img = buildResponsiveImage(
    getImage(
      'hero_main',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&auto=format&fit=crop&q=80'
    ),
    [480, 768, 1000, 1200],
    '(min-width: 1024px) 40vw, 92vw'
  );
  const { isOpen } = getOpenStatus();

  return (
    <section id="top" className="bg-[#FFF6F8]">
      <div className="max-w-6xl mx-auto px-5 py-12 md:py-16 lg:py-20">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div className="order-2 md:order-1">
            <span
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                isOpen
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-[#F7E3E9] text-[#7A4A5C]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isOpen ? 'bg-emerald-500' : 'bg-[#B98A9B]'
                }`}
              />
              {isOpen ? 'Open now' : 'Currently closed'} · Horampalla, Minuwangoda
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-[#1F1720]">
              Ladies &amp; kids wear,{' '}
              <span className="text-[#9B2C5A]">made to fit you.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#5E4F5A] leading-relaxed max-w-lg">
              Saree blouses, dresses, skirts, trousers and kids&apos; outfits.
              Bring your fabric and any photo you like, and we&apos;ll tailor it
              to your measurements.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#9B2C5A] hover:bg-[#821F49] text-white font-medium transition-colors"
              >
                <span>Send an enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${STUDIO_INFO.mobileClean}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#E8CFD7] hover:border-[#9B2C5A] text-[#1F1720] font-medium transition-colors"
              >
                <Phone className="w-4 h-4 text-[#9B2C5A]" />
                <span>{STUDIO_INFO.mobile}</span>
              </a>
            </div>

            <p className="mt-5 flex items-start gap-2 text-sm text-[#7A4A5C]">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#9B2C5A]" />
              <span>S.P Garment #28, Horampalla, Minuwangoda</span>
            </p>
          </div>

          {/* Image — constrained so it stays aligned with text column */}
          <div className="order-1 md:order-2 w-full">
            <div className="relative w-full max-w-md mx-auto md:max-w-none">
              <img
                src={img.src}
                srcSet={img.srcSet}
                sizes={img.sizes}
                width={960}
                height={1200}
                alt="S.P. Garment tailoring in Minuwangoda"
                className="block w-full aspect-[4/5] object-cover rounded-[1.75rem] shadow-lg"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
