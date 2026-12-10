import React from 'react';

interface StitchHandProps {
  gRef?: React.Ref<SVGGElement>;
}

const SKIN = '#F1CDB8';
const SHADE = '#E3B49C';

/**
 * A hand pinching a needle. The needle TIP is the origin (0,0), so placing this
 * group at a point on a stitch path puts the needle exactly on that point.
 * The sleeve fades out so the arm never ends abruptly.
 */
export const StitchHand: React.FC<StitchHandProps> = ({ gRef }) => (
  <g ref={gRef}>
    <defs>
      <linearGradient id="spg-arm-fade" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="250" y2="0">
        <stop offset="0" stopColor="#F7E3E9" stopOpacity="1" />
        <stop offset="1" stopColor="#F7E3E9" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* thread */}
    <path
      d="M 33 -75 C 58 -70, 66 -40, 52 -22 C 40 -8, 20 -10, 4 -2"
      fill="none"
      stroke="#9B2C5A"
      strokeWidth={1.5}
      strokeLinecap="round"
    />

    {/* sleeve (fades out) + cuff */}
    <line x1={146} y1={-110} x2={252} y2={-151} stroke="url(#spg-arm-fade)" strokeWidth={46} />
    <line x1={116} y1={-98} x2={148} y2={-111} stroke="#E8B7C9" strokeWidth={30} strokeLinecap="round" />

    {/* needle */}
    <line x1={0} y1={0} x2={34} y2={-78} stroke="#9AA0A8" strokeWidth={2.2} strokeLinecap="round" />
    <ellipse cx={33} cy={-75} rx={1.2} ry={2.6} transform="rotate(24 33 -75)" fill="#fff" />

    {/* back of hand + curled fingers */}
    <ellipse cx={90} cy={-88} rx={40} ry={23} transform="rotate(-28 90 -88)" fill={SKIN} />
    <ellipse cx={76} cy={-108} rx={12} ry={8} transform="rotate(-35 76 -108)" fill={SHADE} />
    <ellipse cx={89} cy={-114} rx={12} ry={8} transform="rotate(-35 89 -114)" fill={SHADE} />
    <ellipse cx={102} cy={-116} rx={12} ry={8} transform="rotate(-35 102 -116)" fill={SHADE} />
    <ellipse cx={80} cy={-66} rx={22} ry={14} transform="rotate(-20 80 -66)" fill={SKIN} />

    {/* index finger + thumb pinching the needle */}
    <line x1={13} y1={-34} x2={66} y2={-96} stroke={SKIN} strokeWidth={12} strokeLinecap="round" />
    <line x1={11} y1={-26} x2={62} y2={-58} stroke={SKIN} strokeWidth={12} strokeLinecap="round" />
    <line x1={13} y1={-34} x2={66} y2={-96} stroke="rgba(160,100,80,0.18)" strokeWidth={1} />

    {/* nails */}
    <ellipse cx={18} cy={-40} rx={4} ry={2.6} transform="rotate(-49 18 -40)" fill="#F8E2D6" />
    <ellipse cx={16} cy={-28} rx={4} ry={2.6} transform="rotate(-28 16 -28)" fill="#F8E2D6" />
  </g>
);
