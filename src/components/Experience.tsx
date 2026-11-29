import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { EXPERIENCE } from "../data";
import { gsap, prefersReducedMotion } from "../lib/scroll";

export function Experience() {
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!wrap.current || !line.current) return;
    if (prefersReducedMotion()) { line.current.style.transform = "scaleY(1)"; return; }
    const tw = gsap.to(line.current, {
      scaleY: 1, ease: "none",
      scrollTrigger: { trigger: wrap.current, start: "top 70%", end: "bottom 70%", scrub: true },
    });
    return () => { tw.scrollTrigger?.kill(); tw.kill(); };
  }, []);

  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="eyebrow"><b>02</b><i />Experience</div>
        <h2 className="h2">Where I've <span className="serif">built</span> things.</h2>

        <div className="xp" ref={wrap}>
          <div className="xp-line"><i ref={line} /></div>
          {EXPERIENCE.map((x, i) => (
            <motion.article
              key={x.org}
              className="xp-item"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i === 0 ? 0 : 0.05 }}
            >
              <div className="xp-left">
                <div className="period">{x.period}</div>
                <div className="org">{x.org}</div>
                <div className="place">{x.place}</div>
              </div>
              <div className="xp-right">
                <h3>{x.role}</h3>
                <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="tags">{x.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
