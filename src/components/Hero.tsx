import React from 'react';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_INFO } from '../data/tailoringData';
import { useCustomImages } from '../services/imageManager';
import { buildResponsiveImage } from '../utils/imageOptim';
import { getOpenStatus } from '../utils/openStatus';

export const Hero: React.FC = () => {
  const { getImage } = useCustomImages();
  const img = buildResponsiveImage(
    getImage(
      'hero_main',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1400&auto=format&fit=crop&q=85'
    ),
    [480, 768, 1000, 1400],
    '(min-width: 1024px) 46vw, 100vw'
  );
  const { isOpen } = getOpenStatus();
  const reduce = useReducedMotion();

  return (
    <section id="top" className="page-pattern-soft pt-16">
      {/* Tighter padding; top-align so text lines up with image top */}
      <div className="max-w-6xl mx-auto px-5 py-8 md:py-10 lg:py-12">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start">
          <motion.div
            className="order-2 md:order-1 md:pt-1"
            initial={reduce ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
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

            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] text-[#1F1720]">
              Ladies &amp; kids wear,{' '}
              <span className="text-[#9B2C5A]">made to fit you.</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#5E4F5A] leading-relaxed max-w-lg">
              Saree blouses, dresses, skirts, trousers and kids&apos; outfits.
              Bring your fabric and any photo you like, and we&apos;ll tailor it
              to your measurements.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#9B2C5A] hover:bg-[#821F49] text-white font-medium transition-colors shadow-md shadow-[#9B2C5A]/20"
              >
                <span>Send an enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${STUDIO_INFO.mobileClean}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#E8CFD7] hover:border-[#9B2C5A] text-[#1F1720] font-medium transition-colors"
              >
                <Phone className="w-4 h-4 text-[#9B2C5A]" />
                <span>{STUDIO_INFO.mobile}</span>
              </a>
            </div>

            <p className="mt-5 flex items-start gap-2 text-sm text-[#7A4A5C]">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#9B2C5A]" />
              <span>S.P Garment #28, Horampalla, Minuwangoda</span>
            </p>
          </motion.div>

          <motion.div
            className="order-1 md:order-2 w-full"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={img.src}
              srcSet={img.srcSet}
              sizes={img.sizes}
              width={1120}
              height={1400}
              alt="S.P. Garment — ladies and kids wear"
              className="block w-full aspect-[4/5] object-cover object-top rounded-[1.5rem] sm:rounded-[1.75rem] shadow-xl shadow-[#9B2C5A]/12"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
