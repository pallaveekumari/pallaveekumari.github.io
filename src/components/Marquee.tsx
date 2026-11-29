import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "motion/react";

/** Big text band that scrolls forever, speeds up and skews with your scroll speed. */
export function Marquee({ words, base = 40 }: { words: string[]; base?: number }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(vel, [-2500, 2500], [8, -8]);
  const dir = useRef(1);
  const rowRef = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    const move = dir.current * base * (delta / 1000) * (1 + Math.abs(f));
    const half = (rowRef.current?.scrollWidth ?? 2000) / 2;
    let next = x.get() - move;
    if (next <= -half) next += half;
    if (next > 0) next -= half;
    x.set(next);
  });

  const item = (
    <div className="item">
      {words.map((w, i) => (
        <span key={i} style={{ display: "contents" }}>
          <span className={i % 2 ? "o" : ""}>{w}</span>
          <span className="star">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee" aria-hidden>
      <motion.div className="row" ref={rowRef} style={{ x, skewX: skew }}>
        {item}{item}
      </motion.div>
    </div>
  );
}
