import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { PROFILE } from "../data";
import { Magnetic } from "./Magnetic";

function Split({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split("").map((c, i) => <span key={i} className="ch">{c === " " ? " " : c}</span>)}
    </span>
  );
}

function useClock() {
  const fmt = () => new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata", hour12: true }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 20000); return () => clearInterval(id); }, []);
  return t;
}

export function Contact({ onCopy }: { onCopy: () => void }) {
  const time = useClock();
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="eyebrow" style={{ justifyContent: "center" }}><b>06</b><i />Contact</div>
        <motion.h2
          className="giant"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Split text="Let's build" /><br /><Split text="something" className="serif" />
        </motion.h2>
        <p className="sub">Have a role or a project in mind? Email is the fastest way to reach me.</p>
        <div className="actions">
          <Magnetic strength={0.4}>
            <button className="btn btn-lime" onClick={onCopy}>
              <span className="fill" /> {PROFILE.email} <span className="arrow">⧉</span>
            </button>
          </Magnetic>
          <Magnetic><a className="btn btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noopener"><span className="fill" /> LinkedIn <span className="arrow">↗</span></a></Magnetic>
          <Magnetic><a className="btn btn-ghost" href={PROFILE.github} target="_blank" rel="noopener"><span className="fill" /> GitHub <span className="arrow">↗</span></a></Magnetic>
        </div>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Pallavee Kumari</span>
          <span>Bengaluru · {time} IST</span>
          <div className="soc">
            <a href={PROFILE.resume} target="_blank" rel="noopener">Resume</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href={PROFILE.github} target="_blank" rel="noopener">GitHub</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
