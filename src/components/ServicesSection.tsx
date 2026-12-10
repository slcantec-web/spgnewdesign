import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { SERVICES } from '../data/tailoringData';
import { useCustomImages } from '../services/imageManager';
import { buildResponsiveImage } from '../utils/imageOptim';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onEnquire: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onEnquire }) => {
  const { getImage } = useCustomImages();

  return (
    <section id="services" className="py-16 md:py-24 page-pattern">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center mb-10">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#9B2C5A]">
              Established 1998
            </p>
            <h2 className="text-3xl sm:text-4xl text-[#1F1720]">Over two decades of tailoring</h2>
            <p className="mt-4 text-[#5E4F5A] leading-relaxed">
              We have wide experience in every kind of occasion, from personal dresses and function
              wear to dance outfits and school uniforms. Everything is cut and stitched to your own
              measurements.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-wrap justify-center gap-6 [&>*]:w-full sm:[&>*]:w-[calc((100%-1.5rem)/2)] lg:[&>*]:w-[calc((100%-3rem)/3)]">
          {SERVICES.map((s, i) => {
            const img = buildResponsiveImage(
              getImage(s.id, s.image),
              [400, 600, 800],
              '(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw'
            );
            return (
              <Reveal key={s.id} delay={Math.min(i * 0.07, 0.28)}>
                <article className="card-lift rounded-3xl border border-[#F1E2E7] overflow-hidden bg-white flex flex-col h-full">
                  <img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes={img.sizes}
                    width={640}
                    height={400}
                    alt={s.title}
                    className="w-full aspect-[16/10] object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-xl text-[#1F1720]">{s.title}</h3>
                    <p className="mt-2 text-sm text-[#5E4F5A] leading-relaxed flex-1">
                      {s.shortDesc}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#7A4A5C]">
                        <Clock className="w-3.5 h-3.5" />
                        Ready in {s.leadTime}
                      </span>
                      <button
                        type="button"
                        onClick={() => onEnquire(s.title)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9B2C5A] hover:text-[#821F49] cursor-pointer"
                      >
                        Enquire
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
