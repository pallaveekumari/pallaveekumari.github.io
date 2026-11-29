import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { CASES, type Case } from "../data";
import { CaseArt } from "./CaseArt";
import { Magnetic } from "./Magnetic";

const SPRING = { type: "spring", stiffness: 260, damping: 34, mass: 0.9 } as const;

function Card({ c, i, onOpen, wasDragged }: { c: Case; i: number; onOpen: (c: Case) => void; wasDragged: () => boolean }) {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 18 });
  return (
    <motion.button
      className="card"
      data-cursor="view"
      layoutId={`case-${c.id}`}
      onClick={() => { if (!wasDragged()) onOpen(c); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => { mx.set(0.5); my.set(0.5); }}
      aria-label={`Open case study: ${c.title}`}
    >
      <div className="art">
        <CaseArt hue={c.hue} variant={i} />
        <span className="idx">{c.index} / {String(CASES.length).padStart(2, "0")}</span>
        <span className="big" aria-hidden>{c.index}</span>
      </div>
      <span className="open" aria-hidden>→</span>
      <div className="body">
        <span className="kind">{c.kind}</span>
        <h3>{c.title}</h3>
        <p>{c.short}</p>
      </div>
    </motion.button>
  );
}

/** Carousel: arrows, drag / swipe, trackpad and keyboard. Page scroll stays vertical. */
export function Work({ onOpen }: { onOpen: (c: Case) => void }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const [maxX, setMaxX] = useState(0);
  const [stops, setStops] = useState<number[]>([0]);
  const dragged = useRef(false);
  const wheelLock = useRef(0);

  // Measure where each card starts, and how far the track can move.
  const measure = useCallback(() => {
    const t = track.current, v = viewport.current;
    if (!t || !v) return;
    const max = Math.max(0, t.scrollWidth - v.clientWidth);
    const cards = Array.from(t.children) as HTMLElement[];
    const s = cards.map((el) => Math.min(el.offsetLeft - cards[0].offsetLeft, max));
    const unique = s.filter((val, k) => k === 0 || val > s[k - 1] + 1);
    setMaxX(max);
    setStops(unique);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    return () => ro.disconnect();
  }, [measure]);

  const goTo = useCallback((i: number) => {
    const n = Math.max(0, Math.min(stops.length - 1, i));
    setIndex(n);
    animate(x, -stops[n], SPRING);
  }, [stops, x]);

  // re-snap after a resize changes the card positions
  useEffect(() => { goTo(Math.min(index, stops.length - 1)); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stops]);

  const nearest = (pos: number) => {
    let best = 0;
    stops.forEach((s, k) => { if (Math.abs(-pos - s) < Math.abs(-pos - stops[best])) best = k; });
    return best;
  };

  // Trackpad sideways swipe moves one card at a time.
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8) return;
      e.preventDefault();
      const now = performance.now();
      if (now - wheelLock.current < 450) return;
      wheelLock.current = now;
      goTo(index + (e.deltaX > 0 ? 1 : -1));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [goTo, index]);

  const progress = stops.length > 1 ? index / (stops.length - 1) : 0;
  const visible = CASES.length - stops.length + 1; // cards on screen at once
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="work section" id="work">
      <div className="wrap work-head">
        <div>
          <div className="eyebrow"><b>03</b><i />Selected work</div>
          <h2 className="h2">Things I've <span className="serif">shipped.</span></h2>
        </div>
        <p>Seven features I built at YourDOST across backend, web and mobile. Company code is private, so each one is a short case study. Drag or use the arrows, and click a card to see how it works.</p>
      </div>

      <div
        className="carousel"
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Case studies"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
        }}
      >
        <motion.div
          className="track"
          ref={track}
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -maxX, right: 0 }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragStart={() => { dragged.current = true; }}
          onDragEnd={(_, info) => {
            const projected = x.get() + info.velocity.x * 0.25;
            let n = nearest(projected);
            if (n === index && Math.abs(info.offset.x) > 60) n = index + (info.offset.x < 0 ? 1 : -1);
            goTo(n);
            setTimeout(() => { dragged.current = false; }, 50);
          }}
        >
          {CASES.map((c, i) => <Card key={c.id} c={c} i={i} onOpen={onOpen} wasDragged={() => dragged.current} />)}
        </motion.div>
      </div>

      <div className="wrap carousel-ui">
        <div className="count mono">
          <b>{pad(index + 1)}{visible > 1 ? `–${pad(Math.min(index + visible, CASES.length))}` : ""}</b> / {pad(CASES.length)}
        </div>
        <div className="bar" aria-hidden><motion.i animate={{ scaleX: Math.max(0.08, progress) }} transition={SPRING} /></div>
        <div className="arrows">
          <Magnetic>
            <button className="arrow-btn" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous project">←</button>
          </Magnetic>
          <Magnetic>
            <button className="arrow-btn" onClick={() => goTo(index + 1)} disabled={index >= stops.length - 1} aria-label="Next project">→</button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
