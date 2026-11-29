import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CASES, type Case } from "../data";
import { CaseArt } from "./CaseArt";
import { lockScroll } from "../lib/scroll";

export function CaseModal({ open, onClose }: { open: Case | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    lockScroll(!!open);
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [open, onClose]);

  const variant = open ? CASES.findIndex((c) => c.id === open.id) : 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.article
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            layoutId={`case-${open.id}`}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <button className="close" onClick={onClose} ref={closeRef} aria-label="Close case study">✕</button>
            <div className="m-art"><CaseArt hue={open.hue} variant={variant} /></div>
            <motion.div className="m-body" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5 }}>
              <span className="mono lime" style={{ fontSize: 13 }}>{open.index} · {open.kind}</span>
              <h3 id="case-title">{open.title}</h3>
              <p className="lead">{open.summary}</p>

              <h4>How it works</h4>
              <div className="pipe">
                {open.pipeline.map(([a, b], i) => (
                  <motion.div className="st" key={a} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.08 }}>
                    <b>{String(i + 1).padStart(2, "0")} · {a}</b><span>{b}</span>
                  </motion.div>
                ))}
              </div>

              <h4>What I built</h4>
              <ul className="built">{open.built.map((b) => <li key={b}>{b}</li>)}</ul>

              <h4>Tech</h4>
              <div className="tags">{open.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </motion.div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
