import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { PROFILE, STATS } from "../data";
import { gsap, prefersReducedMotion } from "../lib/scroll";

const STORY =
  "I'm a Software Engineer at YourDOST, an enterprise mental-health and wellness platform. I work across the full product: Spring Boot and MySQL on the backend, Next.js and Angular on the web, and Flutter on mobile. I love features that go end to end, from the database migration to the screen a person actually uses.";
const HIGHLIGHT = new Set(["end", "Spring", "Boot", "Next.js", "Flutter", "Angular", "MySQL"]);

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) { setN(to); return; }
    const o = { v: 0 };
    const tw = gsap.to(o, { v: to, duration: 1.6, ease: "power3.out", onUpdate: () => setN(Math.round(o.v)) });
    return () => { tw.kill(); };
  }, [inView, to]);
  return <div className="n" ref={ref}>{n}{suffix && <sup>{suffix}</sup>}</div>;
}

export function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const imgWrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imgWrap, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const words = el.querySelectorAll(".w");
    if (prefersReducedMotion()) { words.forEach((w) => ((w as HTMLElement).style.opacity = "1")); return; }
    const tw = gsap.to(words, {
      opacity: 1, stagger: 0.08, ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
    });
    return () => { tw.scrollTrigger?.kill(); tw.kill(); };
  }, []);

  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="eyebrow"><b>01</b><i />About me</div>
        <h2 className="h2">From Gaya, Bihar <br />to building <span className="serif">end to end.</span></h2>

        <div className="about-grid">
          <motion.div
            ref={imgWrap}
            className="portrait"
            initial={{ clipPath: "inset(100% 0 0 0 round 28px)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0 round 28px)" }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.img src={PROFILE.photo} alt="Pallavee Kumari" style={{ y: imgY }} loading="lazy" />
            <span className="chip tag"><span className="live" /> SDE II @ YourDOST</span>
          </motion.div>

          <div>
            <p className="big-words" ref={textRef}>
              {STORY.split(" ").map((w, i) => (
                <span key={i} className={`w ${HIGHLIGHT.has(w.replace(/[,.:]/g, "")) ? "hl" : ""}`}>{w}</span>
              ))}
            </p>
            <div className="facts">
              <div><span>Based in</span><b>Bengaluru, India</b></div>
              <div><span>From</span><b>Gaya, Bihar</b></div>
              <div><span>Before</span><b>Trydan · Razorpay (intern)</b></div>
              <div><span>Learning</span><b>AWS · GenAI · LLM apps</b></div>
            </div>
          </div>
        </div>

        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <Counter to={s.value} suffix={s.suffix} />
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
