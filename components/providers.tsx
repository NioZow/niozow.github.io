"use client";

import { useLayoutEffect } from "react";
import { MotionConfig } from "motion/react";
import { applyTheme, readTheme } from "@/lib/theme";

/**
 * The theme itself is set before paint by the inline script in each layout's <head>.
 * In development, React's Strict Mode remount resets <html>'s attributes; this
 * puts the saved theme back. In production it changes nothing.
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
