"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "0123456789";

/**
 * Affichage façon tableau des départs (split-flap) :
 * chaque caractère "défile" avant de se fixer sur sa valeur finale.
 * Le rendu serveur affiche directement la valeur finale (SEO / no-JS).
 */
export default function FlapValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let raf = 0;
    const chars = value.split("");
    const totalFrames = 22;

    const run = () => {
      frame += 1;
      const next = chars
        .map((c, i) => {
          if (!/\d/.test(c)) return c;
          const settleAt = totalFrames - (chars.length - i) * 3;
          return frame >= settleAt ? c : GLYPHS[Math.floor(Math.random() * 10)];
        })
        .join("");
      setDisplay(next);
      if (frame < totalFrames) raf = window.setTimeout(run, 45);
      else setDisplay(value);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.clearTimeout(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="flap" aria-label={value}>
      {display.split("").map((c, i) => (
        <span key={i} className={c === " " ? "flap__gap" : "flap__cell"} aria-hidden="true">
          {c}
        </span>
      ))}
    </span>
  );
}
