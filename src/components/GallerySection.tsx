import React from 'react';
import { GALLERY_PHOTOS } from '../data/tailoringData';
import { useCustomImages } from '../services/imageManager';
import { buildResponsiveImage } from '../utils/imageOptim';
import { Reveal } from './Reveal';

export const GallerySection: React.FC = () => {
  const { getImage } = useCustomImages();

  return (
    <section id="gallery" className="py-16 md:py-24 page-pattern-soft">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal>
          <div className="max-w-xl mb-10">
            <h2 className="text-3xl sm:text-4xl text-[#1F1720]">Our work</h2>
            <p className="mt-3 text-[#5E4F5A]">
              A few of the ladies and kids styles we&apos;ve tailored over more than two decades.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {GALLERY_PHOTOS.map((p, i) => {
            const img = buildResponsiveImage(
              getImage(p.id, p.url),
              [280, 400, 560],
              '(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw'
            );
            return (
              <Reveal key={p.id} delay={Math.min(i * 0.05, 0.3)}>
                <figure className="card-lift rounded-2xl overflow-hidden bg-white border border-[#F1E2E7]/80">
                  <img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes={img.sizes}
                    width={480}
                    height={640}
                    alt={p.title}
                    className="w-full aspect-[3/4] object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="px-3 py-2.5 text-xs sm:text-sm text-[#1F1720]">
                    {p.title}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
