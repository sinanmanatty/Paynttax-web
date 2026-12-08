import type { ReactNode } from 'react';

/** Original line illustrations, one per business type (ids from SOLUTIONS). */
const INK = '#052556';
const BLUE = '#0146ad';
const SOFT = '#b6d3ff';
const PALE = '#d9e8ff';
const WARM = '#f59e0b';
const GREEN = '#10b981';

const ART: Record<string, ReactNode> = {
  supermarket: (
    <>
      <path d="M20 46h160M20 82h160" stroke={INK} strokeWidth="3" />
      {[28, 52, 76].map((x) => (
        <rect key={x} x={x} y="22" width="18" height="23" rx="3" fill={x === 52 ? WARM : SOFT} />
      ))}
      {[112, 134, 156].map((x) => (
        <rect key={x} x={x} y="56" width="16" height="25" rx="7" fill={x === 134 ? GREEN : SOFT} />
      ))}
      <g className="art-move">
        <path d="M54 80h70l-9 30H66z" fill="#fff" stroke={BLUE} strokeWidth="3" strokeLinejoin="round" />
        <path d="M42 70h8l16 40" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
        <path d="M72 88h40M75 98h33" stroke={SOFT} strokeWidth="3" />
        <circle cx="74" cy="119" r="5" fill={INK} />
        <circle cx="108" cy="119" r="5" fill={INK} />
      </g>
    </>
  ),
  hypermarket: (
    <>
      <rect x="28" y="22" width="112" height="72" rx="6" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="36" y="30" width="96" height="56" rx="2" fill={PALE} />
      <path d="M84 94v16M62 112h44" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <g className="art-move">
        <rect x="132" y="48" width="36" height="66" rx="7" fill="#fff" stroke={BLUE} strokeWidth="3" />
        <path d="M144 56h12" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
        {[140, 145, 148, 154, 159].map((x) => (
          <path key={x} d={`M${x} 76v18`} stroke={INK} strokeWidth="2" />
        ))}
      </g>
      <path d="M46 70l20-20 16 14 30-24" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  restaurant: (
    <>
      <path d="M22 98h156" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M52 98v22M148 98v22" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <g className="art-move">
        <path d="M62 86a38 38 0 0 1 76 0z" fill={SOFT} stroke={BLUE} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="100" cy="44" r="5" fill={WARM} />
      </g>
      <path d="M54 92h92" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
      <path d="M32 56v38M26 56v12a6 6 0 0 0 12 0V56" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M168 94V54c-9 6-10 20 0 25" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  cafe: (
    <>
      <path d="M52 62h66v26a26 26 0 0 1-26 26H78a26 26 0 0 1-26-26z" fill={SOFT} stroke={BLUE} strokeWidth="3" />
      <path d="M118 70h6a14 14 0 0 1 0 28h-8" fill="none" stroke={BLUE} strokeWidth="3" />
      <path d="M40 120h92" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <g className="art-move">
        {[70, 86, 102].map((x) => (
          <path key={x} d={`M${x} 52c-8-9 8-13 0-24`} fill="none" stroke={WARM} strokeWidth="3" strokeLinecap="round" />
        ))}
      </g>
      <path d="M144 40h30v56l-5-4-5 4-5-4-5 4-5-4-5 4z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M151 52h16M151 62h16M151 72h10" stroke={SOFT} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  laundry: (
    <>
      <rect x="36" y="22" width="74" height="98" rx="8" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M36 44h74" stroke={INK} strokeWidth="3" />
      <circle cx="49" cy="33" r="4" fill={WARM} />
      <circle cx="62" cy="33" r="4" fill={GREEN} />
      <circle cx="73" cy="82" r="27" fill={PALE} stroke={BLUE} strokeWidth="3" />
      <path d="M52 86c9-10 16 8 25 0s12-3 17-1" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <g className="art-move">
        <path d="M146 34c0-6 9-6 9 0 0 5-5 4-5 10" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M150 44l-26 18 8 13 7-5v40h30V70l7 5 8-13-26-18c-3 6-13 6-8 0z" fill={SOFT} stroke={BLUE} strokeWidth="3" strokeLinejoin="round" />
        <path d="M159 84h5v11h-5z" fill={WARM} />
      </g>
    </>
  ),
  services: (
    <>
      <path d="M48 18h58l22 22v82H48z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M106 18v22h22" fill={PALE} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M62 56h50M62 70h50M62 84h32" stroke={SOFT} strokeWidth="4" strokeLinecap="round" />
      <path d="M62 104h22" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
      <g className="art-move">
        <circle cx="136" cy="96" r="24" fill={GREEN} />
        <path d="M125 96l8 8 15-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),
};

export function BusinessArt({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 136" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="72" rx="92" ry="62" fill="#eef5ff" />
      {ART[id]}
    </svg>
  );
}
