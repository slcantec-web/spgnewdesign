import React from 'react';
import { Scissors } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

/** A dashed stitch line that sews itself outward from a pair of scissors as it scrolls into view. */
export const StitchDivider: React.FC = () => {
  const reduce = useReducedMotion();
  const viewport = { once: true, margin: '0px 0px -8% 0px' };
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="max-w-6xl mx-auto px-5 py-2 flex items-center gap-3" aria-hidden="true">
      <motion.span
        className="flex-1 border-t-2 border-dashed border-[#9B2C5A]/35 origin-right"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewport}
        transition={{ duration: 1, ease }}
      />
      <motion.span
        className="text-[#9B2C5A]"
        initial={reduce ? false : { opacity: 0, rotate: -40 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={viewport}
        transition={{ duration: 0.6, ease }}
      >
        <Scissors className="w-4 h-4" />
      </motion.span>
      <motion.span
        className="flex-1 border-t-2 border-dashed border-[#9B2C5A]/35 origin-left"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewport}
        transition={{ duration: 1, ease }}
      />
    </div>
  );
};
