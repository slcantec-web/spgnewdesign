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

const DESIGN = ACTIVE_STITCH_DESIGN;
const SEGMENTS = DESIGN.segments;
const TOTAL = DESIGN.total;
const { start: START, nameDelay: NAME_DELAY, contentDelay: CONTENT_DELAY } = getTiming(DESIGN);

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

interface StitchPathProps {
  id: string;
  d: string;
  start: number;
  dur: number;
  p: MotionValue<number>;
  register: (el: SVGPathElement | null) => void;
}

/** A dashed "stitch" line that is progressively revealed through a mask. */
const StitchPath: React.FC<StitchPathProps> = ({ id, d, start, dur, p, register }) => {
  const reveal = useTransform(p, (v) => clamp01((v - start) / dur));
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={CANVAS.width} height={CANVAS.height}>
        <motion.path
          d={d}
          fill="none"
          stroke="#fff"
          strokeWidth={12}
          strokeLinecap="butt"
          style={{ pathLength: reveal }}
        />
      </mask>
      <path
        ref={register}
        d={d}
        fill="none"
        stroke="#9B2C5A"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="8 6"
        mask={`url(#${id})`}
      />
    </>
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
      const bob = Math.sin(v * 26) * 3; // needle dips in and out of the fabric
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
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="relative max-w-3xl mx-auto px-5 py-8 md:py-12 text-center">
        {/* ---------- Blank canvas + hand stitching ---------- */}
        <motion.div
          className="mx-auto max-w-xl rounded-3xl border border-[#F1E2E7] bg-white shadow-xl shadow-[#9B2C5A]/10"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(155,44,90,0.035) 0 1px, transparent 1px 6px), repeating-linear-gradient(90deg, rgba(155,44,90,0.035) 0 1px, transparent 1px 6px)',
          }}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg
            viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label="S.P. Garment — hand-stitched embroidery"
          >
            {SEGMENTS.map((s, i) => (
              <StitchPath
                key={`${DESIGN.id}-${i}`}
                id={`spg-stitch-mask-${i}`}
                d={s.d}
                start={s.start}
                dur={s.dur}
                p={p}
                register={(el) => {
                  pathEls.current[i] = el;
                }}
              />
            ))}

            {/* Shop name — slowly appears after the stitching */}
            <motion.text
              x={CANVAS.width / 2}
              y={CANVAS.height - 38}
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
              y={CANVAS.height - 12}
              textAnchor="middle"
              fill="#9B2C5A"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 13, letterSpacing: '0.32em' }}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.6, delay: d(NAME_DELAY + 0.6), ease: 'easeOut' }}
            >
              LADIES &amp; KIDS TAILOR SHOP
            </motion.text>

            {/* Hand + needle (tip of the needle is the origin) */}
            <motion.g style={{ opacity: needleOpacity }} pointerEvents="none">
              <g ref={needleRef}>
                {/* thread */}
                <path
                  d="M 42 -42 C 62 -30, 74 -8, 104 -4"
                  fill="none"
                  stroke="#9B2C5A"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
                {/* needle */}
                <line x1={0} y1={0} x2={46} y2={-46} stroke="#8A8F98" strokeWidth={2.4} strokeLinecap="round" />
                <circle cx={42} cy={-42} r={1.6} fill="#fff" />
                {/* sleeve + arm */}
                <line x1={150} y1={-70} x2={290} y2={-110} stroke="#F7E3E9" strokeWidth={30} strokeLinecap="round" />
                <line x1={104} y1={-62} x2={170} y2={-82} stroke="#EFC7B2" strokeWidth={20} strokeLinecap="round" />
                {/* palm */}
                <ellipse cx={96} cy={-66} rx={32} ry={22} transform="rotate(-22 96 -66)" fill="#F1CDB8" />
                {/* index finger + thumb pinching the needle */}
                <line x1={36} y1={-40} x2={72} y2={-78} stroke="#F1CDB8" strokeWidth={12} strokeLinecap="round" />
                <line x1={30} y1={-28} x2={70} y2={-44} stroke="#EBBFA8" strokeWidth={12} strokeLinecap="round" />
                <circle cx={34} cy={-38} r={3.4} fill="#F6DCCB" />
                <circle cx={28} cy={-27} r={3.2} fill="#F3D3BF" />
              </g>
            </motion.g>
          </svg>
        </motion.div>

        {/* ---------- Existing hero content ---------- */}
        <motion.div
          className="mt-8"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: d(CONTENT_DELAY), ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
              isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-[#F7E3E9] text-[#7A4A5C]'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-emerald-500' : 'bg-[#B98A9B]'}`} />
            {isOpen ? 'Open now' : 'Currently closed'} · Horampalla, Minuwangoda
          </span>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] text-[#1F1720]">
            Ladies &amp; kids wear,{' '}
            <span className="text-[#9B2C5A]">made to fit you.</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#5E4F5A] leading-relaxed max-w-lg mx-auto">
            Saree blouses, dresses, skirts, trousers and kids&apos; outfits. Bring your fabric and any
            photo you like, and we&apos;ll tailor it to your measurements.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#9B2C5A] hover:bg-[#821F49] text-white font-medium transition-colors shadow-md shadow-[#9B2C5A]/20"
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

          <p className="mt-5 flex items-start justify-center gap-2 text-sm text-[#7A4A5C]">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#9B2C5A]" />
            <span>S.P Garment #28, Horampalla, Minuwangoda</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};
