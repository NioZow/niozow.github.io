"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

import { CHAR_MS, HOLD_MS, TYPE_DELAY_MS } from "@/lib/typing";

/** Inside a Replay the replay drives the loop, so Typed doesn't loop on its own. */
const InReplay = createContext(false);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Holds `el` back (`data-wait`) while it is below the fold, and calls `onVisible`
 * once it scrolls into view, or right away if it is already visible. `onVisible`
 * must be stable, such as a state setter.
 */
function useWhenVisible(ref: React.RefObject<HTMLElement | null>, onVisible?: () => void, enabled = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    if (el.getBoundingClientRect().top < window.innerHeight) {
      onVisible?.();
      return;
    }
    el.dataset.wait = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        delete el.dataset.wait;
        observer.disconnect();
        onVisible?.();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, onVisible, enabled]);
}

/**
 * A command that types itself out (see .typed in globals.css), stays a moment,
 * clears at once and types again. The first run is pure CSS, so it works
 * without JavaScript; the loop needs it.
 */
export function Typed({ text, delay = TYPE_DELAY_MS }: { text: string; delay?: number }) {
  const inReplay = useContext(InReplay);
  const ref = useRef<HTMLSpanElement>(null);
  const [run, setRun] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useWhenVisible(ref, undefined, !inReplay);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return (
    <span
      // A new key remounts the span: the text clears and the animation starts over.
      key={run}
      ref={ref}
      className="typed"
      style={
        {
          "--n": text.length,
          "--char": `${CHAR_MS}ms`,
          // Later runs start almost at once after the clear.
          "--delay": `${run === 0 ? delay : 250}ms`,
        } as React.CSSProperties
      }
      onAnimationEnd={(event) => {
        if (inReplay || event.target !== event.currentTarget || prefersReducedMotion()) return;
        timer.current = setTimeout(() => setRun((r) => r + 1), HOLD_MS);
      }}
    >
      {text}
    </span>
  );
}

/**
 * Replays a little terminal session: everything inside clears at once, then the
 * commands type and the output prints again (`.typed` and `.line-in` children).
 * `duration` is how long one run takes before the hold.
 */
export function Replay({
  children,
  duration,
  className = "",
}: {
  children: React.ReactNode;
  duration: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  const [started, setStarted] = useState(false);
  const start = useCallback(() => setStarted(true), []);
  useWhenVisible(ref, start);

  useEffect(() => {
    if (!started || prefersReducedMotion()) return;
    const id = setTimeout(() => setRun((r) => r + 1), duration + HOLD_MS);
    return () => clearTimeout(id);
  }, [started, run, duration]);

  return (
    <InReplay.Provider value>
      <div ref={ref} className="replay">
        {/* A new key remounts the session, which restarts every animation in it. */}
        <div key={run} className={className}>
          {children}
        </div>
      </div>
    </InReplay.Provider>
  );
}
