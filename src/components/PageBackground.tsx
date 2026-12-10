import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useCustomImages } from '../services/imageManager';
import { buildResponsiveImage } from '../utils/imageOptim';
import { ACTIVE_STITCH_DESIGN, getTiming } from '../data/stitchDesigns';

const DEFAULT_BG =
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1400&auto=format&fit=crop&q=85';

/** Strength of the photo (0–1). Raise for a stronger background, lower for a fainter one. */
const BG_OPACITY = 0.2;

/**
 * Soft, transparent photo that stays fixed behind the whole page.
 * It uses the admin "hero_main" image (or an optional "page_bg" key) and
 * fades in right after the shop name appears in the hero.
 */
export const PageBackground: React.FC = () => {
  const { getImage } = useCustomImages();
  const reduce = useReducedMotion();
  const { bgDelay } = getTiming(ACTIVE_STITCH_DESIGN);

  const img = buildResponsiveImage(
    getImage('page_bg', getImage('hero_main', DEFAULT_BG)),
    [768, 1200, 1600, 2000],
    '100vw'
  );

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <motion.img
        src={img.src}
        srcSet={img.srcSet}
        sizes={img.sizes}
        alt=""
        className="w-full h-full object-cover object-center select-none"
        loading="eager"
        decoding="async"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: BG_OPACITY }}
        transition={{ duration: 2.2, delay: reduce ? 0 : bgDelay, ease: 'easeOut' }}
      />
    </div>
  );
};
