import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PROFILE } from "../data";
import { Magnetic } from "./Magnetic";
import { Scramble } from "./Scramble";
import { scrollToId } from "../lib/scroll";

const HeroScene = lazy(() => import("./HeroScene"));

const ease = [0.16, 1, 0.3, 1] as const;

function Letters({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} aria-hidden>
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          className="ch"
          initial={{ y: "105%", rotate: 8 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ delay: delay + i * 0.03, duration: 1, ease }}
        >
          {c === " " ? " " : c}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [show3d, setShow3d] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) setShow3d(true);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <header className="hero" id="top" ref={ref}>
      <motion.div className="hero-canvas" style={{ scale: sceneScale }} aria-hidden>
        {show3d && (
          <Suspense fallback={null}>
            <HeroScene active={onScreen} />
          </Suspense>
        )}
      </motion.div>

      {ready && (
        <motion.div className="wrap hero-inner" style={{ y, opacity: fade }}>
          <motion.div className="hero-meta" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8, ease }}>
            <span className="chip"><span className="live" /> SDE II · Backend &amp; Full Stack</span>
            <span className="chip">{PROFILE.location}</span>
          </motion.div>

          <h1 aria-label="I build the whole system: backend, web and mobile.">
            <span className="line"><Letters text="I build the" delay={0.15} /></span>
            <span className="line"><Letters text="whole" delay={0.35} className="serif" /> <Letters text="system." delay={0.5} /></span>
          </h1>

          <motion.div className="hero-foot" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1, ease }}>
            <div>
              <p>
                I'm <b>Pallavee Kumari</b>, a software engineer with 4 years of experience. I build APIs in <b>Java Spring Boot</b>,
                web apps in <b>Next.js</b> and <b>Angular</b>, and mobile apps in <b>Flutter</b>, from the database table to the button the user taps.
              </p>
              <p className="scramble" style={{ marginTop: 14 }}>
                currently shipping → <Scramble words={["backend APIs", "web apps", "mobile apps", "AI features"]} />
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Magnetic>
                <a className="btn btn-lime" href="#work" onClick={(e) => { e.preventDefault(); scrollToId("work"); }}>
                  <span className="fill" /> See my work <span className="arrow">→</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a className="btn btn-ghost" href={PROFILE.resume} target="_blank" rel="noopener">
                  <span className="fill" /> Resume <span className="arrow">↗</span>
                </a>
              </Magnetic>
            </div>
            <div className="scroll-hint"><i /> scroll</div>
          </motion.div>
        </motion.div>
      )}
    </header>
  );
}
