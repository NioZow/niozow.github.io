"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/posts";

/** Table of contents that highlights the section being read. */
export function TableOfContents({ headings, title }: { headings: Heading[]; title: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label={title} className="text-sm">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-fg-subtle">{title}</p>
      <ul className="space-y-0.5 border-l border-border">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? "location" : undefined}
              className={`-ml-px block border-l py-1.5 leading-snug transition-colors ${
                h.depth === 3 ? "pl-7" : "pl-4"
              } ${
                active === h.id
                  ? "border-accent text-fg"
                  : "border-transparent text-fg-subtle hover:border-border-strong hover:text-fg"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
