import { useEffect, useState } from "react";
import { motion } from "motion/react";

const NAME = "Pallavee Kumari";

/** Counts 0 → 100 while the name rises in, then the whole screen slides up. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { onDone(); return; }
    const start = performance.now();
    const dur = 1700;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 250);
    };
    raf = requestAnimationFrame(tick);
    // safety net: never keep the visitor waiting if animation frames are paused
    const fallback = setTimeout(onDone, 3500);
    return () => { cancelAnimationFrame(raf); clearTimeout(fallback); };
  }, [onDone]);

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="pl-top">
        <span>Portfolio · 2026</span>
        <span>Backend · Web · Mobile</span>
      </div>
      <div>
        <div className="pl-name" aria-label={NAME}>
          {NAME.split("").map((c, i) => (
            <motion.span
              key={i}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.15 + i * 0.035, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {c === " " ? " " : c}
            </motion.span>
          ))}
        </div>
        <div className="pl-bottom">
          <span className="mono muted">Loading the system…</span>
          <span className="pl-count">{n}</span>
        </div>
        <div className="pl-bar"><i style={{ transform: `scaleX(${n / 100})` }} /></div>
      </div>
    </motion.div>
  );
}
