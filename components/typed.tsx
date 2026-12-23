"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

import { CHAR_MS, CYCLE_MS, TYPE_DELAY_MS } from "@/lib/typing";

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
 * Counts runs: the first starts once the element is in view, then a new one
 * every CYCLE_MS. Remounting on each run (key={run}) clears the content at
 * once and restarts its CSS animations.
 */
function useCycle(ref: React.RefObject<HTMLElement | null>, enabled = true) {
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  const start = useCallback(() => setStarted(true), []);
  useWhenVisible(ref, start, enabled);

  useEffect(() => {
    if (!started || prefersReducedMotion()) return;
    const id = setTimeout(() => setRun((r) => r + 1), CYCLE_MS);
    return () => clearTimeout(id);
  }, [started, run]);

  return run;
}

/**
 * A command that types itself out (see .typed in globals.css), then clears at
 * once and types again every CYCLE_MS. The first run is pure CSS, so it works
 * without JavaScript; the loop needs it.
 */
export function Typed({ text, delay = TYPE_DELAY_MS }: { text: string; delay?: number }) {
  const inReplay = useContext(InReplay);
  const ref = useRef<HTMLSpanElement>(null);
  // Inside a Replay, the replay remounts this span, so it doesn't cycle on its own.
  const run = useCycle(ref, !inReplay);

  return (
    <span
      key={run}
      ref={ref}
      className="typed"
      style={{ "--n": text.length, "--char": `${CHAR_MS}ms`, "--delay": `${delay}ms` } as React.CSSProperties}
    >
      {text}
    </span>
  );
}

/**
 * Replays a little terminal session every CYCLE_MS: everything inside clears at
 * once, then the commands type and the output prints again (`.typed` and
 * `.line-in` children).
 */
export function Replay({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const run = useCycle(ref);

  return (
    <InReplay.Provider value>
      <div ref={ref} className="replay">
        <div key={run} className={className}>
          {children}
        </div>
      </div>
    </InReplay.Provider>
  );
}
