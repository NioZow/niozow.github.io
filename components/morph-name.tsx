"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "#%&@$*+=<>/\\|[]{}?!01";
/** Delay between two letters starting to decode, left to right. */
const STAGGER = 55;
/** How long a letter scrambles before it settles, plus up to SPREAD at random. */
const SCRAMBLE = 240;
const SPREAD = 140;
/** A scrambling letter shows a new glyph this often. */
const TICK = 45;
/** The automatic cycle: `text` stays for REST (plus up to REST_SPREAD), `alt` for HOLD. */
const FIRST = 2200;
const REST = 4500;
const REST_SPREAD = 2500;
const HOLD = 2600;

type Letter = { char: string; scrambling: boolean };

const toLetters = (text: string, length: number): Letter[] =>
  Array.from({ length }, (_, i) => ({ char: Array.from(text)[i] ?? "", scrambling: false }));

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/**
 * A word whose letters swell in weight and width as the pointer gets close,
 * using the variable axes of Bricolage Grotesque.
 *
 * With `alt`, the word glitches and decodes, letter by letter, into `alt`, holds,
 * then decodes back, on a loop. Hovering (or tapping) it shows `alt` for as long
 * as the pointer stays; the loop resumes after. With reduced motion there is no
 * loop and hovering swaps the words instantly.
 * Without JavaScript it is simply bold `text`.
 */
export function MorphName({ text, alt, className = "" }: { text: string; alt?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const length = Math.max(Array.from(text).length, Array.from(alt ?? "").length);
  const [letters, setLetters] = useState(() => toLetters(text, length));
  const [glitch, setGlitch] = useState<"" | "burst">("");

  // Weight and width follow the pointer.
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    const spans = Array.from(root.querySelectorAll<HTMLSpanElement>(".morph-letter"));
    let frame = 0;

    function onMove(event: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const span of spans) {
          const box = span.getBoundingClientRect();
          const dx = event.clientX - (box.left + box.width / 2);
          const dy = event.clientY - (box.top + box.height / 2);
          // 1 when the pointer is on the letter, 0 beyond ~350px.
          const near = Math.max(0, 1 - Math.hypot(dx, dy) / 350);
          span.style.setProperty("--wght", String(Math.round(420 + near * 380)));
          span.style.setProperty("--wdth", String(Math.round(78 + near * 22)));
        }
      });
    }
    function onLeave() {
      for (const span of spans) {
        span.style.removeProperty("--wght");
        span.style.removeProperty("--wdth");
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

  // Hover decodes `text` into `alt`, and back.
  useEffect(() => {
    const root = ref.current;
    if (!root || !alt) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hoverable = window.matchMedia("(hover: hover)").matches;

    let frame = 0;
    let revealed = false;
    let hovered = false;
    type Timers = Set<ReturnType<typeof setTimeout>>;
    const timers: Timers = new Set();
    const autoTimers: Timers = new Set();
    const later = (fn: () => void, ms: number, set: Timers = timers) => {
      const id = setTimeout(() => {
        set.delete(id);
        fn();
      }, ms);
      set.add(id);
    };

    function decode(target: string) {
      cancelAnimationFrame(frame);
      if (reduced) {
        setLetters(toLetters(target, length));
        return;
      }
      const to = Array.from(target);
      const ends = Array.from({ length }, (_, i) => i * STAGGER + SCRAMBLE + Math.random() * SPREAD);
      const starts = Array.from({ length }, (_, i) => i * STAGGER);
      const glyphs = Array.from({ length }, randomGlyph);
      let start = 0;
      let lastTick = 0;
      setGlitch("burst");
      later(() => setGlitch(""), 320);

      const step = (now: number) => {
        if (!start) start = now;
        const t = now - start;
        if (now - lastTick >= TICK) {
          lastTick = now;
          for (let i = 0; i < length; i++) glyphs[i] = randomGlyph();
        }
        setLetters((prev) =>
          prev.map((letter, i) => {
            if (t < starts[i]) return letter;
            if (t < ends[i]) return { char: glyphs[i], scrambling: true };
            return { char: to[i] ?? "", scrambling: false };
          }),
        );
        if (t < Math.max(...ends)) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }

    function show(next: boolean) {
      if (next === revealed) return;
      revealed = next;
      decode(next ? alt! : text);
    }

    // The loop: rest on `text`, glitch into `alt`, hold, glitch back.
    function stopAuto() {
      for (const id of autoTimers) clearTimeout(id);
      autoTimers.clear();
    }
    function auto(delay: number) {
      if (reduced) return;
      stopAuto();
      later(
        () => {
          if (hovered || document.visibilityState !== "visible") return auto(REST);
          show(true);
          later(
            () => {
              if (hovered) return;
              show(false);
              auto(REST + Math.random() * REST_SPREAD);
            },
            HOLD,
            autoTimers,
          );
        },
        delay,
        autoTimers,
      );
    }

    const onEnter = () => {
      if (!hoverable) return;
      hovered = true;
      stopAuto();
      show(true);
    };
    const onLeave = () => {
      if (!hoverable) return;
      hovered = false;
      show(false);
      auto(REST);
    };
    // Touch screens have no hover: a tap toggles, and the loop carries on from there.
    const onClick = () => {
      if (hoverable) return;
      stopAuto();
      if (revealed) {
        show(false);
        auto(REST);
      } else {
        show(true);
        later(() => {
          show(false);
          auto(REST);
        }, HOLD, autoTimers);
      }
    };
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("click", onClick);
    auto(FIRST);

    return () => {
      cancelAnimationFrame(frame);
      for (const id of timers) clearTimeout(id);
      stopAuto();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("click", onClick);
    };
  }, [text, alt, length]);

  return (
    <span ref={ref} className={`${alt ? "name-glitch" : ""} ${className}`} data-glitch={glitch || undefined}>
      <span className="sr-only">{text}</span>
      {letters.map((letter, i) => (
        <span
          key={i}
          aria-hidden
          className="morph-letter"
          data-scrambling={letter.scrambling || undefined}
          style={{ "--i": i } as React.CSSProperties}
        >
          {letter.char}
        </span>
      ))}
    </span>
  );
}
