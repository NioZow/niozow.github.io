"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Languages } from "lucide-react";
import { LOCALE_STORAGE_KEY, localeNames, locales, type Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  /** Post slugs that have a page in each language. */
  slugIndex: Record<Locale, string[]>;
  /** Accessible name of the button, in the current language. */
  label: string;
};

/** The same page in another language; a post with no page there goes to that language's posts list. */
function targetPath(pathname: string, from: Locale, to: Locale, slugIndex: Props["slugIndex"]) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] !== from) return `/${to}/`;
  parts[0] = to;
  if (parts[1] === "posts" && parts[2] && !slugIndex[to].includes(parts[2])) {
    return `/${to}/posts/`;
  }
  return `/${parts.join("/")}/`;
}

/**
 * Shows the current language. Hovering or clicking opens a menu that names
 * each language in full, so it is always clear which one a click leads to.
 */
export function LanguageSwitcher({ locale, slugIndex, label }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  // Close on a click outside, or on Escape (focus goes back to the button).
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => cancelClose, []);

  return (
    <div
      ref={rootRef}
      className="relative"
      // Hover opens it with a mouse; touch and keyboard use the button.
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        cancelClose();
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        cancelClose();
        closeTimer.current = setTimeout(() => setOpen(false), 150);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${label}: ${localeNames[locale]}`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 font-mono text-xs font-medium transition-colors ${
          open ? "border-border-strong text-fg" : "border-border text-fg-muted hover:border-border-strong hover:text-fg"
        } bg-bg-elevated`}
      >
        <Languages aria-hidden className="size-3.5" />
        {locale.toUpperCase()}
        <ChevronDown aria-hidden className={`size-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {/* The padding-top bridges the gap, so moving the mouse down doesn't close the menu. */}
      <div
        id={menuId}
        className={`absolute right-0 top-full z-50 pt-2 transition-[opacity,translate,visibility] duration-150 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="min-w-40 overflow-hidden rounded-2xl border border-border bg-bg-elevated p-1.5 shadow-xl shadow-black/20">
          {locales.map((l) => {
            const current = l === locale;
            return (
              <li key={l}>
                <Link
                  href={current ? pathname : targetPath(pathname, locale, l, slugIndex)}
                  hrefLang={l}
                  lang={l}
                  aria-current={current ? "true" : undefined}
                  onClick={() => {
                    setOpen(false);
                    try {
                      localStorage.setItem(LOCALE_STORAGE_KEY, l);
                    } catch {}
                  }}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${
                    current ? "text-fg" : "text-fg-muted hover:bg-surface hover:text-fg"
                  }`}
                >
                  <span className="w-5 font-mono text-[11px] text-fg-subtle">{l.toUpperCase()}</span>
                  <span className="flex-1">{localeNames[l]}</span>
                  {current && <Check aria-hidden className="size-4 text-accent" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
