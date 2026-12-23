"use client";

import { applyTheme } from "@/lib/theme";
import { Moon, Sun } from "lucide-react";

type Props = { labels: { toLight: string; toDark: string } };

/**
 * Both icons and both labels are rendered; CSS picks the right one from the
 * `.dark` class, so the server HTML always matches the client (no hydration mismatch).
 */
export function ThemeToggle({ labels }: Props) {
  const toggle = () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    // Switch instantly: pause every transition for one frame, so colors don't animate.
    const style = document.createElement("style");
    style.textContent = "*,*::before,*::after{transition:none!important}";
    document.head.appendChild(style);
    applyTheme(next, true);
    void document.body.offsetHeight;
    requestAnimationFrame(() => style.remove());
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="group relative grid size-9 place-items-center rounded-full border border-border bg-bg-elevated text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
    >
      <Sun
        aria-hidden
        className="size-4 rotate-0 scale-100 transition-transform duration-300 group-hover:rotate-45 dark:hidden"
      />
      <Moon
        aria-hidden
        className="hidden size-4 transition-transform duration-300 group-hover:-rotate-12 dark:block"
      />
      <span className="sr-only dark:hidden">{labels.toDark}</span>
      <span className="sr-only hidden dark:inline">{labels.toLight}</span>
    </button>
  );
}
