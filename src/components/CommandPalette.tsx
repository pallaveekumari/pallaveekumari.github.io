import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CASES, NAV, PROFILE, type Case } from "../data";
import { lockScroll, scrollToId } from "../lib/scroll";
import { toggleTheme } from "../lib/theme";

type Cmd = { label: string; hint: string; run: () => void };

export function CommandPalette({ open, setOpen, onCase, onCopy }: {
  open: boolean; setOpen: (v: boolean) => void; onCase: (c: Case) => void; onCopy: () => void;
}) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const cmds = useMemo<Cmd[]>(() => [
    ...NAV.map((n) => ({ label: `Go to ${n.label}`, hint: "section", run: () => scrollToId(n.id) })),
    { label: "Go to Earlier projects", hint: "section", run: () => scrollToId("earlier") },
    ...CASES.map((c) => ({ label: `Case study: ${c.title}`, hint: "work", run: () => onCase(c) })),
    { label: "Switch light / dark mode", hint: "theme", run: () => toggleTheme() },
    { label: "Download resume", hint: "pdf", run: () => window.open(PROFILE.resume, "_blank", "noopener") },
    { label: "Copy email address", hint: "contact", run: onCopy },
    { label: "Open LinkedIn", hint: "link", run: () => window.open(PROFILE.linkedin, "_blank", "noopener") },
    { label: "Open GitHub", hint: "link", run: () => window.open(PROFILE.github, "_blank", "noopener") },
  ], [onCase, onCopy]);

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(!open); }
      else if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    lockScroll(open);
    if (open) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 30); }
  }, [open]);

  const run = (i: number) => { const c = list[i]; if (!c) return; setOpen(false); setTimeout(c.run, 60); };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="pal" role="dialog" aria-modal="true" aria-label="Quick menu"
            onClick={(e) => e.stopPropagation()} data-lenis-prevent
            initial={{ y: -16, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: -10, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <input
              ref={input} value={q} placeholder="Type a command or search…" aria-label="Search commands"
              onChange={(e) => { setQ(e.target.value); setSel(0); }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % Math.max(1, list.length)); }
                if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + list.length) % Math.max(1, list.length)); }
                if (e.key === "Enter") { e.preventDefault(); run(sel); }
              }}
            />
            <ul role="listbox">
              {list.length === 0 && <li>No results</li>}
              {list.map((c, i) => (
                <li key={c.label} data-cmd role="option" aria-selected={i === sel} className={i === sel ? "on" : ""}
                  onMouseEnter={() => setSel(i)} onClick={() => run(i)}>
                  {c.label}<small>{c.hint}</small>
                </li>
              ))}
            </ul>
            <div className="hint">↑ ↓ move · Enter open · Esc close</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
