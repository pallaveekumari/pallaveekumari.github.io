import { motion } from "motion/react";
import { EARLIER } from "../data";

export function Earlier() {
  return (
    <section className="section" id="earlier">
      <div className="wrap">
        <div className="eyebrow"><b>04</b><i />Earlier projects</div>
        <h2 className="h2">Where it all <span className="serif">started.</span></h2>
        <p className="muted" style={{ marginTop: 18, maxWidth: 560 }}>
          Projects from my Full Stack program at Masai School and my early freelance work. Solo, team and clone projects, labelled honestly.
        </p>
        <div className="earlier">
          {EARLIER.map((p, i) => (
            <motion.article
              key={p.name}
              className="mini"
              initial={{ opacity: 0, y: 40, rotateX: 18 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
            >
              <div className="th">
                {p.img ? <img src={`/assets/work/${p.img}.jpg`} alt={`${p.name} screenshot`} loading="lazy" /> : <span className="ph">{p.name.slice(0, 2)}</span>}
              </div>
              <div className="in">
                <h3>{p.name} <small>{p.tag}</small></h3>
                <p>{p.desc}</p>
                <div className="lk">
                  <a href={p.live} target="_blank" rel="noopener">Live ↗</a>
                  <a href={p.code} target="_blank" rel="noopener">Code ↗</a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
