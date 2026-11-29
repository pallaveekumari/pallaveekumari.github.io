import { motion } from "motion/react";
import { EDUCATION, SKILLS } from "../data";

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="eyebrow"><b>05</b><i />Skills &amp; education</div>
        <h2 className="h2">The <span className="serif">toolkit.</span></h2>

        <div className="skills">
          {SKILLS.map((s, i) => (
            <motion.div
              key={s.group}
              className="sk"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.07 }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
              }}
            >
              <h3>{s.group} <span>{String(s.items.length).padStart(2, "0")}</span></h3>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </motion.div>
          ))}
        </div>

        <div className="edu">
          {EDUCATION.map((e, i) => (
            <motion.div
              key={e.title}
              className="edu-c"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="p">{e.period}</span>
              <h3>{e.title}</h3>
              <p>{e.place}</p>
            </motion.div>
          ))}
        </div>
        <div className="learning"><b>Currently learning →</b> AWS basics (EC2, S3) · Generative AI · Building apps with LLMs</div>
      </div>
    </section>
  );
}
