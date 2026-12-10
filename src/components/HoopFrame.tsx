import React from 'react';

interface HoopFrameProps {
  /** radius of the fabric circle */
  r: number;
}

/** Embroidery hoop: woven fabric, wooden ring and screw clamp. Drawn around (0,0). */
export const HoopFrame: React.FC<HoopFrameProps> = ({ r }) => {
  const mid = r + 7; // centre line of the wooden ring (ring is 14 wide)
  return (
    <g>
      <defs>
        <pattern id="spg-weave" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 0H6M0 0V6" stroke="rgba(155,44,90,0.07)" strokeWidth="0.8" fill="none" />
        </pattern>
      </defs>

      {/* fabric */}
      <circle r={r} fill="#FFFDFB" />
      <circle r={r} fill="url(#spg-weave)" />
      <circle r={r - 2} fill="none" stroke="rgba(120,80,50,0.16)" strokeWidth={5} />

      {/* wooden ring */}
      <circle r={mid} fill="none" stroke="#C99B6D" strokeWidth={14} />
      <circle r={mid + 2.5} fill="none" stroke="#E6C8A2" strokeWidth={2} />
      <circle r={r} fill="none" stroke="#A47848" strokeWidth={1.5} />
      <circle r={r + 14} fill="none" stroke="#A47848" strokeWidth={1.5} />

      {/* screw clamp */}
      <rect x={-17} y={-mid - 11} width={34} height={22} rx={4} fill="#B58655" stroke="#8F6740" />
      <rect x={-5} y={-mid - 27} width={10} height={18} rx={2} fill="#8F6740" />
      <rect x={-12} y={-mid - 33} width={24} height={9} rx={4} fill="#A47848" stroke="#8F6740" />
    </g>
  );
};
