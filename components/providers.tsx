"use client";

import { useLayoutEffect } from "react";
import { MotionConfig } from "motion/react";
import { applyTheme, readTheme } from "@/lib/theme";

/**
 * The theme itself is set before paint by the inline script in each layout's <head>.
 * In development, React's Strict Mode remount resets <html>'s attributes; this
 * puts the saved theme back. It also themes app/global-error.tsx, which only
 * renders in the browser, where the inline script doesn't run.
 */
function ThemeSync() {
  useLayoutEffect(() => {
    applyTheme(readTheme());
  }, []);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeSync />
      {children}
    </MotionConfig>
  );
}
