import React, { useEffect, useRef } from 'react';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import { STUDIO_INFO } from '../data/tailoringData';
import { ACTIVE_STITCH_DESIGN, CANVAS, getTiming } from '../data/stitchDesigns';
import { getOpenStatus } from '../utils/openStatus';
import { HoopFrame } from './HoopFrame';
import { StitchHand } from './StitchHand';

const DESIGN = ACTIVE_STITCH_DESIGN;
const SEGMENTS = DESIGN.segments;
const TOTAL = DESIGN.total;
const { start: START, nameDelay: NAME_DELAY } = getTiming(DESIGN);
const MASK = CANVAS.fabricR + 20;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

interface StitchPathProps {
  id: string;
  d: string;
  start: number;
  dur: number;
  width: number;
  p: MotionValue<number>;
  register: (el: SVGPathElement | null) => void;
}

/** A dashed "stitch" line that is progressively revealed through a mask. */
const StitchPath: React.FC<StitchPathProps> = ({ id, d, start, dur, width, p, register }) => {
  const reveal = useTransform(p, (v) => clamp01((v - start) / dur));
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x={-MASK} y={-MASK} width={MASK * 2} height={MASK * 2}>
        <motion.path
          d={d}
          fill="none"
          stroke="#fff"
          strokeWidth={14}
          strokeLinecap="butt"
          style={{ pathLength: reveal }}
        />
      </mask>
      <path
        ref={register}
        d={d}
        fill="none"
        stroke="#9B2C5A"
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="7 5"
        mask={`url(#${id})`}
      />
    </>
  );
};

const HEADLINE = [
  { text: 'Ladies & kids wear,', className: '' },
  { text: 'made to fit you.', className: 'text-[#9B2C5A]' },
];

const LETTER_COUNT = HEADLINE.reduce((sum, part) => sum + part.text.replace(/ /g, '').length, 0);
const LETTER_DURATION = 0.45;
/** Spacing chosen so the last letter lands exactly when the stitching ends. */
const LETTER_STEP = (TOTAL - LETTER_DURATION) / (LETTER_COUNT - 1);

/** Headline whose letters slide in from the left, one after another. */
const AnimatedHeadline: React.FC<{ delay: number; reduce: boolean }> = ({ delay, reduce }) => {
  let n = 0; // running letter index across both lines
  return (
    <h1
      aria-label={HEADLINE.map((part) => part.text).join(' ')}
      className="mt-3 text-[1.75rem] sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] leading-[1.1] text-[#1F1720]"
    >
      {HEADLINE.map((part) => (
        <span key={part.text} aria-hidden="true" className={part.className}>
          {part.text.split(' ').map((word, w) => (
            <React.Fragment key={w}>
              {/* each word stays unbroken so lines only wrap between words */}
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((letter, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={reduce ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: LETTER_DURATION, delay: reduce ? 0 : delay + n++ * LETTER_STEP, ease: 'easeOut' }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>{' '}
            </React.Fragment>
          ))}
        </span>
      ))}
    </h1>
  );
};

export const Hero: React.FC = () => {
  const { isOpen } = getOpenStatus();
  const reduce = useReducedMotion();

  // p = stitching progress in seconds (0 → TOTAL)
  const p = useMotionValue(reduce ? TOTAL : 0);
  const needleOpacity = useMotionValue(0);
  const pathEls = useRef<(SVGPathElement | null)[]>([]);
  const needleRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const place = (v: number) => {
      let idx = SEGMENTS.length - 1;
      for (let i = 0; i < SEGMENTS.length; i++) {
        if (v < SEGMENTS[i].start + SEGMENTS[i].dur) {
          idx = i;
          break;
        }
      }
      const seg = SEGMENTS[idx];
      const el = pathEls.current[idx];
      if (!el || !needleRef.current) return;
      const t = clamp01((v - seg.start) / seg.dur);
      const pt = el.getPointAtLength(el.getTotalLength() * t);
      const bob = Math.sin(v * 26) * 2.5; // needle dips in and out of the fabric
      needleRef.current.setAttribute(
        'transform',
        `translate(${pt.x.toFixed(1)} ${(pt.y + bob).toFixed(1)})`
      );
    };

    place(p.get());
    if (reduce) return;

    const unsub = p.on('change', place);
    const stitching = animate(p, TOTAL, {
      duration: TOTAL,
      delay: START,
      ease: 'linear',
      onComplete: () => {
        animate(needleOpacity, 0, { duration: 0.7 });
      },
    });
    const showNeedle = animate(needleOpacity, 1, { duration: 0.5, delay: Math.max(0, START - 0.2) });

    return () => {
      unsub();
      stitching.stop();
      showNeedle.stop();
    };
  }, [reduce, p, needleOpacity]);

  const d = (s: number) => (reduce ? 0 : s);

  return (
    // Transparent: the page-wide background photo (PageBackground) shows through
    <section id="top" className="relative overflow-hidden pt-16 lg:min-h-svh lg:flex lg:items-center">
      <div className="relative w-full max-w-6xl mx-auto px-5 py-3 md:py-8 text-center lg:py-6 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 lg:text-left">
        {/* ---------- Embroidery hoop + hand stitching (size follows screen height) ---------- */}
        <motion.div
          className="mx-auto w-full max-w-[clamp(15rem,46svh,34rem)] lg:max-w-[min(34rem,calc((100svh_-_7rem)*1.46))] max-lg:[@media(max-height:600px)]:max-w-[12rem] drop-shadow-[0_16px_22px_rgba(155,44,90,0.16)]"
          initial={reduce ? false : { opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg
            viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label="S.P. Garment — hand-stitched embroidery"
          >
            <g transform={`translate(${CANVAS.cx} ${CANVAS.cy})`}>
              <HoopFrame r={CANVAS.fabricR} />

              {SEGMENTS.map((s, i) => (
                <StitchPath
                  key={`${DESIGN.id}-${i}`}
                  id={`spg-stitch-mask-${i}`}
                  d={s.d}
                  start={s.start}
                  dur={s.dur}
                  width={s.width ?? 2.6}
                  p={p}
                  register={(el) => {
                    pathEls.current[i] = el;
                  }}
                />
              ))}

              {/* Hand + needle (needle tip sits exactly on the stitch point) */}
              <motion.g style={{ opacity: needleOpacity }} pointerEvents="none">
                <StitchHand gRef={needleRef} />
              </motion.g>
            </g>

            {/* Shop name — slowly appears after the stitching */}
            <motion.text
              x={CANVAS.width / 2}
              y={CANVAS.height - 48}
              textAnchor="middle"
              fill="#1F1720"
              style={{ fontFamily: 'var(--font-serif)', fontSize: 46 }}
              initial={reduce ? false : { opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.8, delay: d(NAME_DELAY), ease: 'easeOut' }}
            >
              S.P. Garment
            </motion.text>
            <motion.text
              x={CANVAS.width / 2}
              y={CANVAS.height - 20}
              textAnchor="middle"
              fill="#9B2C5A"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 13, letterSpacing: '0.32em' }}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.6, delay: d(NAME_DELAY + 0.6), ease: 'easeOut' }}
            >
              LADIES &amp; KIDS TAILOR SHOP
            </motion.text>
          </svg>
        </motion.div>

        {/* ---------- Hero content ---------- */}
        <motion.div
          className="mt-3 sm:mt-5 lg:mt-0"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: d(START), ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
              isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-[#F7E3E9] text-[#7A4A5C]'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-emerald-500' : 'bg-[#B98A9B]'}`} />
            {isOpen ? 'Open now' : 'Currently closed'} · Horampalla, Minuwangoda
          </span>

          <AnimatedHeadline delay={d(START)} reduce={!!reduce} />

          <p className="mt-3 text-sm sm:text-lg text-[#5E4F5A] leading-relaxed max-w-lg mx-auto lg:mx-0">
            Saree blouses, dresses, skirts, trousers and kids&apos; outfits. Bring your fabric and any
            photo you like, and we&apos;ll tailor it to your measurements.
          </p>

          <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:gap-3 sm:justify-center lg:justify-start">
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center gap-2 px-3 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#9B2C5A] hover:bg-[#821F49] text-white text-sm sm:text-base font-medium whitespace-nowrap transition-colors shadow-md shadow-[#9B2C5A]/20"
            >
              <span>Send an enquiry</span>
              <ArrowRight className="hidden sm:block w-4 h-4" />
            </a>
            <a
              href={`tel:${STUDIO_INFO.mobileClean}`}
              className="inline-flex items-center justify-center gap-2 px-3 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white border border-[#E8CFD7] hover:border-[#9B2C5A] text-[#1F1720] text-sm sm:text-base font-medium whitespace-nowrap transition-colors"
            >
              <Phone className="w-4 h-4 text-[#9B2C5A]" />
              <span>{STUDIO_INFO.mobile}</span>
            </a>
          </div>

          <p className="mt-3 sm:mt-5 flex items-start justify-center lg:justify-start gap-2 text-sm text-[#7A4A5C]">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#9B2C5A]" />
            <span>S.P Garment #28, Horampalla, Minuwangoda</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};
