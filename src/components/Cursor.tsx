import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/*
  Custom cursor.
  - Dot follows the mouse almost instantly; the ring trails it smoothly (GSAP quickTo, no React re-renders).
  - Ring uses mix-blend-mode: difference, so it is visible on any background.
  - States: grows on links, "VIEW" on project cards, "DRAG" while dragging the carousel, shrinks on press.
  - The native cursor is only hidden after the first mouse move, so there is never "no cursor".
*/
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = dot.current, r = ring.current, l = label.current;
    if (!fine || reduce || !d || !r || !l) return;

    const dx = gsap.quickTo(d, "x", { duration: 0.08, ease: "power3.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.08, ease: "power3.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.38, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.38, ease: "power3.out" });

    let lastX = -100, lastY = -100, started = false, down = false, mode = "";

    const setMode = (m: string) => {
      if (m === mode) return;
      mode = m;
      r.dataset.mode = m;
      d.dataset.mode = m;
      l.textContent = m === "view" ? "VIEW" : m === "drag" ? "DRAG" : "";
    };
    const check = (t: Element | null) => {
      if (down && t?.closest(".carousel")) return setMode("drag");
      if (t?.closest("[data-cursor='view']")) return setMode("view");
      if (t?.closest("a, button, [role='button'], input, li[data-cmd], .sk li")) return setMode("link");
      setMode("");
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lastX = e.clientX; lastY = e.clientY;
      if (!started) {
        started = true;
        gsap.set([d, r], { x: lastX, y: lastY });
        document.body.classList.add("has-cursor");
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
      }
      dx(lastX); dy(lastY); rx(lastX); ry(lastY);
      check(e.target as Element);
    };
    const press = () => { down = true; r.classList.add("down"); check(document.elementFromPoint(lastX, lastY)); };
    const release = () => { down = false; r.classList.remove("down"); check(document.elementFromPoint(lastX, lastY)); };
    const onScroll = () => started && check(document.elementFromPoint(lastX, lastY));
    const leave = () => gsap.to([d, r], { autoAlpha: 0, duration: 0.25 });
    const enter = () => started && gsap.to([d, r], { autoAlpha: 1, duration: 0.25 });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden><span ref={label} /></div>
      <div className="cursor-dot" ref={dot} aria-hidden />
    </>
  );
}
