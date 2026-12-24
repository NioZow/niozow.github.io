"use client";

import Link from "next/link";
import { useId } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

type Item = { href: string; label: string };

export function NavLinks({ items, label }: { items: Item[]; label: string }) {
  const pathname = usePathname();
  // The header renders this twice (desktop and small screens). A shared layoutId
  // would make motion show only one of the two pills, so each nav gets its own.
  const pillId = `nav-pill-${useId()}`;
  const current = pathname.endsWith("/") ? pathname : `${pathname}/`;

  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const active = current.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative block rounded-full px-3 py-1.5 font-mono text-sm font-medium transition-colors ${
                  active ? "text-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={pillId}
                    className="absolute inset-0 -z-10 rounded-full border border-border bg-surface"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <Label text={item.label} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Shows a leading `~/` (a directory) or `$ ` (a command) in the accent color. */
function Label({ text }: { text: string }) {
  const match = /^(~\/|\$ )(.*)$/.exec(text);
  if (!match) return text;
  return (
    <>
      <span className="text-accent">{match[1]}</span>
      {match[2]}
    </>
  );
}
