"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, Share2 } from "lucide-react";

export type ShareLabels = {
  copyLink: string;
  linkCopied: string;
  share: string;
};

/** Resolves a site path (or full URL) against the page, so it works in dev and behind a basePath. */
function absolute(url: string) {
  return new URL(url, window.location.href).href;
}

function useCopy(url: string) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(absolute(url));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }
  return { copied, copy };
}

/** True once hydrated in a browser with the Web Share API (phones, most desktop browsers). */
function useCanShare() {
  return useSyncExternalStore(
    () => () => {},
    () => typeof navigator.share === "function",
    () => false,
  );
}

const pill =
  "inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3.5 py-1.5 text-sm font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg";

/** Copy link and, where the browser has one, the native share sheet. */
export function ShareButtons({
  url,
  title,
  labels,
  className = "",
}: {
  url: string;
  title: string;
  labels: ShareLabels;
  className?: string;
}) {
  const { copied, copy } = useCopy(url);
  const canShare = useCanShare();

  async function share() {
    try {
      await navigator.share({ title, url: absolute(url) });
    } catch {} // dismissed
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <button type="button" onClick={copy} className={pill}>
        {copied ? <Check aria-hidden className="size-4 text-accent" /> : <Link2 aria-hidden className="size-4" />}
        {copied ? labels.linkCopied : labels.copyLink}
      </button>
      {canShare && (
        <button type="button" onClick={share} className={pill}>
          <Share2 aria-hidden className="size-4" />
          {labels.share}
        </button>
      )}
      <span role="status" className="sr-only">
        {copied ? labels.linkCopied : ""}
      </span>
    </div>
  );
}

/** Icon-only copy-link button, for post lists. */
export function CopyLinkIcon({ url, labels, className = "" }: { url: string; labels: ShareLabels; className?: string }) {
  const { copied, copy } = useCopy(url);
  const label = copied ? labels.linkCopied : labels.copyLink;
  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        title={label}
        className={`grid size-8 place-items-center rounded-lg border border-transparent text-fg-subtle transition-colors hover:border-border hover:bg-bg-elevated hover:text-fg ${className}`}
      >
        {copied ? <Check aria-hidden className="size-4 text-accent" /> : <Link2 aria-hidden className="size-4" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? labels.linkCopied : ""}
      </span>
    </>
  );
}
