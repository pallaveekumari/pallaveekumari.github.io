import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { PROFILE, type Case } from "./data";
import { ScrollTrigger, startSmoothScroll } from "./lib/scroll";
import { Preloader } from "./components/Preloader";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Work } from "./components/Work";
import { CaseModal } from "./components/CaseModal";
import { Earlier } from "./components/Earlier";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { CommandPalette } from "./components/CommandPalette";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Case | null>(null);
  const [palette, setPalette] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const done = useCallback(() => setLoading(false), []);

  useEffect(() => {
    if (loading) return;
    const stop = startSmoothScroll();
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    window.addEventListener("load", () => ScrollTrigger.refresh());
    return () => { clearTimeout(t); stop(); };
  }, [loading]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setToast("Email copied ✓");
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
    setTimeout(() => setToast(null), 2200);
  }, []);

  const openCase = useCallback((c: Case) => setActive(c), []);
  const closeCase = useCallback(() => setActive(null), []);

  return (
    <>
      <div className="aurora" aria-hidden><i /><i /></div>
      <div className="grain" aria-hidden />
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
      <Cursor />

      <AnimatePresence>{loading && <Preloader key="pl" onDone={done} />}</AnimatePresence>

      <Nav onPalette={() => setPalette(true)} />
      <main>
        <Hero ready={!loading} />
        <Marquee words={["Backend", "Web", "Mobile", "Spring Boot", "Next.js", "Flutter"]} />
        <About />
        <Experience />
        <Work onOpen={openCase} />
        <Earlier />
        <Skills />
        <Contact onCopy={copyEmail} />
      </main>

      <CaseModal open={active} onClose={closeCase} />
      <CommandPalette open={palette} setOpen={setPalette} onCase={openCase} onCopy={copyEmail} />

      <AnimatePresence>
        {toast && (
          <motion.div className="toast" role="status" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
