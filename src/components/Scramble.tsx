import { useEffect, useState } from "react";

const CHARS = "!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/** Cycles through words with a "decoding" text-scramble effect. */
export function Scramble({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, raf = 0, frame = 0;
    let cur = words[0];
    const run = () => {
      i = (i + 1) % words.length;
      const target = words[i];
      const from = cur.length;
      const len = Math.max(from, target.length);
      frame = 0;
      const step = () => {
        frame++;
        let out = "";
        for (let k = 0; k < len; k++) {
          const settle = k * 2 + 8;
          if (frame >= settle) out += target[k] ?? "";
          else out += frame > k ? CHARS[Math.floor(Math.random() * CHARS.length)] : (cur[k] ?? "");
        }
        setText(out);
        if (frame < len * 2 + 8) raf = requestAnimationFrame(step);
        else { setText(target); cur = target; }
      };
      step();
    };
    const id = setInterval(run, interval);
    return () => { clearInterval(id); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <b aria-live="off">{text}</b>;
}
