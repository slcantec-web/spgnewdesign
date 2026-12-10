import React from 'react';

interface StitchHandProps {
  gRef?: React.Ref<SVGGElement>;
}

const LINE = '#9C5F45';

/* Drawn with +x running from the needle tip up the arm; the group is rotated into place. */
const INDEX =
  'M 25 -4 C 25 -10, 31 -13, 38 -14 C 46 -16, 52 -19, 59 -23 C 67 -28, 74 -33, 83 -35 C 93 -37, 104 -31, 112 -24 L 104 -6 C 92 -10, 82 -15, 73 -14 C 64 -12, 57 -7, 49 -5 C 42 -2, 36 1, 31 1 C 27 1, 25 -1, 25 -4 Z';
const THUMB =
  'M 29 7 C 29 2, 35 0, 42 1 C 51 2, 58 3, 66 4 C 77 4, 89 3, 100 5 C 114 7, 127 11, 138 12 L 136 36 C 119 37, 103 36, 90 29 C 80 24, 72 18, 63 16 C 54 15, 47 16, 40 15 C 33 14, 29 11, 29 7 Z';
const PALM =
  'M 72 -30 C 87 -40, 108 -35, 124 -23 C 136 -15, 148 -14, 164 -15 L 164 28 C 146 30, 134 35, 118 35 C 101 35, 88 27, 79 15 C 72 4, 66 -18, 72 -30 Z';
const MIDDLE =
  'M 36 -17 C 36 -23, 43 -25, 50 -26 C 59 -29, 66 -36, 75 -41 C 87 -47, 100 -39, 104 -28 L 88 -17 C 82 -26, 76 -26, 69 -22 C 62 -17, 55 -13, 47 -13 C 40 -12, 36 -13, 36 -17 Z';
const RING =
  'M 51 -28 C 51 -34, 58 -35, 64 -37 C 72 -41, 79 -49, 90 -50 C 102 -51, 111 -41, 112 -30 L 97 -24 C 94 -34, 89 -36, 83 -33 C 76 -29, 70 -24, 62 -23 C 55 -22, 51 -24, 51 -28 Z';
const LITTLE =
  'M 69 -38 C 69 -43, 75 -44, 81 -47 C 89 -54, 98 -58, 107 -53 C 116 -48, 121 -39, 121 -29 L 108 -26 C 107 -36, 103 -41, 97 -40 C 92 -38, 86 -33, 79 -32 C 73 -31, 69 -34, 69 -38 Z';

/** A filled shape outlined everywhere except its straight joining edge, so no seam shows. */
const Part: React.FC<{ d: string; fill?: string }> = ({ d, fill = 'url(#spg-skin)' }) => (
  <>
    <path d={d} fill={fill} stroke="none" />
    <path d={d.replace(' L ', ' M ').replace(' Z', '')} fill="none" />
  </>
);

export const StitchHand: React.FC<StitchHandProps> = ({ gRef }) => (
  <g ref={gRef}>
    <defs>
      <linearGradient id="spg-skin" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="40">
        <stop offset="0" stopColor="#F3C9AC" />
        <stop offset="0.5" stopColor="#E4AC89" />
        <stop offset="1" stopColor="#C4825F" />
      </linearGradient>
      <linearGradient id="spg-skin-back" gradientUnits="userSpaceOnUse" x1="0" y1="-58" x2="0" y2="-12">
        <stop offset="0" stopColor="#DDA382" />
        <stop offset="1" stopColor="#B87757" />
      </linearGradient>
      <linearGradient id="spg-sleeve" gradientUnits="userSpaceOnUse" x1="158" y1="0" x2="250" y2="0">
        <stop offset="0" stopColor="#8F2A55" />
        <stop offset="0.55" stopColor="#9B2C5A" stopOpacity="0.9" />
        <stop offset="1" stopColor="#9B2C5A" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="spg-steel" gradientUnits="userSpaceOnUse" x1="0" y1="-1.5" x2="0" y2="1.5">
        <stop offset="0" stopColor="#F4F6F8" />
        <stop offset="1" stopColor="#69707A" />
      </linearGradient>
      <radialGradient id="spg-shadow">
        <stop offset="0" stopColor="#4A2030" stopOpacity="0.22" />
        <stop offset="1" stopColor="#4A2030" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* soft shadow the hand casts on the fabric */}
    <ellipse cx={62} cy={-6} rx={62} ry={20} transform="rotate(-30 62 -6)" fill="url(#spg-shadow)" />

    <g transform="rotate(-38)" stroke={LINE} strokeWidth={0.7} strokeOpacity={0.55} strokeLinejoin="round">
      {/* curled fingers behind */}
      <Part d={LITTLE} fill="url(#spg-skin-back)" />
      <Part d={RING} fill="url(#spg-skin-back)" />
      <Part d={MIDDLE} />
      <path d={PALM} fill="url(#spg-skin)" />

      {/* needle, held between thumb and index finger */}
      <path d="M 0 0 L 11 -1.1 L 66 -1.5 C 71 -1.5, 71 1.5, 66 1.5 L 11 1.1 Z" fill="url(#spg-steel)" stroke="none" />
      <ellipse cx={63} cy={0} rx={3.2} ry={0.6} fill="#555C66" stroke="none" />
      <path
        d="M 63 0 C 78 22, 58 46, 38 40 C 18 34, 20 12, 2 2"
        fill="none"
        stroke="#9B2C5A"
        strokeOpacity={1}
        strokeWidth={1.2}
        strokeLinecap="round"
      />

      <Part d={INDEX} />
      <Part d={THUMB} />

      {/* nails */}
      <path d="M 27 -6 C 28 -10, 34 -12, 41 -12.5 C 43 -10, 41 -7.5, 37 -6.5 C 33 -5.5, 29 -4.5, 27 -6 Z" fill="#EBA9A0" strokeOpacity={0.35} />
      <path d="M 32 5 C 33 2.5, 40 2, 47 3.5 C 49 6, 46 8.5, 41 8.5 C 36 8.5, 32 7.5, 32 5 Z" fill="#EBA9A0" strokeOpacity={0.35} />
      <path d="M 31 -7.5 C 33 -9.5, 36 -10.5, 39 -10.8 M 35 4 C 38 3.5, 41 3.8, 44 4.6" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={1} strokeLinecap="round" />

      {/* knuckle creases */}
      <path
        d="M 55 -18 q 4 4 4 9 M 59 -20 q 3 4 3 8 M 62 6 q -2 4 0 8 M 66 6 q -2 4 0 8 M 96 8 C 100 16, 108 22, 118 24 M 80 -30 q 6 2 8 8"
        fill="none"
        strokeOpacity={0.35}
        strokeLinecap="round"
      />
      {/* highlights */}
      <path
        d="M 44 -12 C 56 -17, 66 -29, 82 -31 M 50 5 C 66 8, 88 6, 112 12 M 100 -24 C 118 -13, 138 -9, 158 -9"
        fill="none"
        stroke="#FBE0CB"
        strokeOpacity={0.75}
        strokeWidth={2.4}
        strokeLinecap="round"
      />

      {/* sleeve (fades out) + cuff */}
      <path d="M 160 -19 C 190 -23, 225 -26, 255 -28 L 255 40 C 225 38, 190 36, 160 32 Z" fill="url(#spg-sleeve)" stroke="none" />
      <path d="M 153 -19 C 158 -21, 164 -21, 168 -19 C 171 -2, 171 16, 168 33 C 163 35, 157 35, 153 32 C 156 15, 156 -3, 153 -19 Z" fill="#E8B7C9" />
      <path d="M 162 -18 C 165 -2, 165 16, 162 32" fill="none" stroke="#9B2C5A" strokeDasharray="3 2.5" strokeWidth={1} />
    </g>
  </g>
);
