import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { NAV } from "../data";
import { scrollToId } from "../lib/scroll";
import { ThemeToggle } from "./ThemeToggle";

export function Nav({ onPalette }: { onPalette: () => void }) {
  const [active, setActive] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 400);
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.nav
      className="nav"
      aria-label="Main"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden ? -90 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href="#top" className="logo" onClick={(e) => { e.preventDefault(); scrollToId("top"); }} aria-label="Back to top">PK</a>
      {NAV.map((n) => (
        <a
          key={n.id}
          href={`#${n.id}`}
          className={`link ${active === n.id ? "active" : ""}`}
          onClick={(e) => { e.preventDefault(); scrollToId(n.id); }}
        >
          {active === n.id && <motion.span layoutId="navpill" className="pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
          {n.label}
        </a>
      ))}
      <ThemeToggle />
      <button className="k" onClick={onPalette} aria-label="Open quick menu">
        <span>Menu</span> <kbd>⌘K</kbd>
      </button>
    </motion.nav>
  );
}
