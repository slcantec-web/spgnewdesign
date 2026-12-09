import React from 'react';
import { GALLERY_PHOTOS } from '../data/tailoringData';
import { useCustomImages } from '../services/imageManager';
import { buildResponsiveImage } from '../utils/imageOptim';

export const GallerySection: React.FC = () => {
  const { getImage } = useCustomImages();

  return (
    <section id="gallery" className="py-16 md:py-24 bg-[#FFF6F8]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="max-w-xl mb-10">
          <h2 className="text-3xl sm:text-4xl text-[#1F1720]">Our work</h2>
          <p className="mt-3 text-[#5E4F5A]">A few of the ladies and kids styles we've tailored.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {GALLERY_PHOTOS.map((p) => {
            const img = buildResponsiveImage(
              getImage(p.id, p.url),
              [280, 400, 560],
              '(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw'
            );
            return (
              <figure key={p.id} className="rounded-2xl overflow-hidden bg-white">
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
            );
          })}
        </div>
      </div>
    </section>
  );
};
