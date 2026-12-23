"use client";

import { useEffect, useRef } from "react";

/**
 * A word whose letters swell in weight and width as the pointer gets close,
 * using the variable axes of Bricolage Grotesque. Without JavaScript, or with
 * reduced motion, it is simply bold text.
 */
export function MorphName({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>(".morph-letter"));
    let frame = 0;

    function onMove(event: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const letter of letters) {
          const box = letter.getBoundingClientRect();
          const dx = event.clientX - (box.left + box.width / 2);
          const dy = event.clientY - (box.top + box.height / 2);
          // 1 when the pointer is on the letter, 0 beyond ~350px.
          const near = Math.max(0, 1 - Math.hypot(dx, dy) / 350);
          letter.style.setProperty("--wght", String(Math.round(420 + near * 380)));
          letter.style.setProperty("--wdth", String(Math.round(78 + near * 22)));
        }
      });
    }
    function onLeave() {
      for (const letter of letters) {
        letter.style.removeProperty("--wght");
        letter.style.removeProperty("--wdth");
      }
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {Array.from(text).map((char, i) => (
        <span key={i} aria-hidden className="morph-letter" style={{ "--i": i } as React.CSSProperties}>
          {char}
        </span>
      ))}
    </span>
  );
}
