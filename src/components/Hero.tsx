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
    '(min-width: 1024px) 42vw, 92vw'
  );
  const { isOpen } = getOpenStatus();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFF6F8]"
    >
      {/* Soft background accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F3D4DE]/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#F7E3E9]/60 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-5 pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center">
          {/* Copy column — vertically centered with image */}
          <div className="flex flex-col justify-center order-2 md:order-1">
            <span
              className={`inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide ${
                isOpen
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-[#F7E3E9] text-[#7A4A5C]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isOpen ? 'bg-emerald-500' : 'bg-[#B98A9B]'
                }`}
              />
              {isOpen ? 'Open now' : 'Currently closed'} · Horampalla, Minuwangoda
            </span>

            <h1 className="mt-5 text-[2.15rem] leading-[1.12] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] text-[#1F1720]">
              Ladies &amp; kids wear,{' '}
              <span className="text-[#9B2C5A]">made to fit you.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#5E4F5A] leading-relaxed max-w-md">
              Saree blouses, dresses, skirts, trousers and kids&apos; outfits.
              Bring your fabric and any photo you like, and we&apos;ll tailor it
              to your measurements.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#9B2C5A] hover:bg-[#821F49] text-white font-medium shadow-sm shadow-[#9B2C5A]/25 transition-colors"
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

            <div className="mt-6 flex items-center gap-2 text-sm text-[#7A4A5C]">
              <MapPin className="w-4 h-4 shrink-0 text-[#9B2C5A]" />
              <span>S.P Garment #28, Horampalla, Minuwangoda</span>
            </div>
          </div>

          {/* Image column */}
          <div className="relative order-1 md:order-2">
            <div className="relative mx-auto w-full max-w-md md:max-w-none">
              {/* Decorative frame accent */}
              <div
                aria-hidden
                className="absolute -inset-3 sm:-inset-4 rounded-[2.25rem] border border-[#E8CFD7]/80 -z-10"
              />
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 h-24 w-24 sm:h-32 sm:w-32 rounded-3xl bg-[#9B2C5A]/10 -z-10"
              />

              <img
                src={img.src}
                srcSet={img.srcSet}
                sizes={img.sizes}
                width={960}
                height={1200}
                alt="S.P. Garment tailoring in Minuwangoda"
                className="w-full aspect-[4/5] object-cover rounded-[1.75rem] sm:rounded-[2rem] shadow-xl shadow-[#9B2C5A]/10"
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
