import { memo } from "react";

/** Generative artwork for each case study: a different pattern per project, tinted by its hue. */
export const CaseArt = memo(function CaseArt({ hue, variant }: { hue: number; variant: number }) {
  const c1 = `hsl(${hue} 90% 62%)`;
  const c2 = `hsl(${(hue + 60) % 360} 80% 55%)`;
  const id = `g${hue}-${variant}`;
  const motif = variant % 4;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <radialGradient id={`${id}-bg`} cx="70%" cy="20%" r="90%">
          <stop offset="0" stopColor={c1} stopOpacity=".55" />
          <stop offset=".45" stopColor={c2} stopOpacity=".18" />
          <stop offset="1" style={{ stopColor: "var(--art-base)" }} stopOpacity="1" />
        </radialGradient>
        <linearGradient id={`${id}-ln`} x1="0" x2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="var(--art-base)" />
      <rect width="400" height="300" fill={`url(#${id}-bg)`} />
      {motif === 0 &&
        Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx="290" cy="90" r={20 + i * 22} fill="none" stroke={`url(#${id}-ln)`} strokeOpacity={0.6 - i * 0.055} />
        ))}
      {motif === 1 &&
        Array.from({ length: 12 }, (_, r) =>
          Array.from({ length: 16 }, (_, c) => {
            const d = Math.hypot(c - 11, r - 3);
            return <circle key={`${r}-${c}`} cx={14 + c * 25} cy={14 + r * 25} r={Math.max(0.6, 4.2 - d * 0.33)} fill={c1} fillOpacity={Math.max(0.12, 0.9 - d * 0.07)} />;
          })
        )}
      {motif === 2 &&
        Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M -20 ${60 + i * 16} C 100 ${10 + i * 16}, 260 ${140 + i * 12}, 420 ${40 + i * 15}`} fill="none" stroke={`url(#${id}-ln)`} strokeOpacity={0.15 + i * 0.04} />
        ))}
      {motif === 3 &&
        Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={170 + i * 14} y={30 + i * 14} width={200 - i * 28} height={200 - i * 28} rx={18} fill="none" stroke={`url(#${id}-ln)`} strokeOpacity={0.75 - i * 0.08} transform={`rotate(${i * 6} 270 130)`} />
        ))}
    </svg>
  );
});
