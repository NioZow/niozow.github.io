"use client";

import { useSyncExternalStore } from "react";
import { Typed } from "./typed";

const FALLBACK = "./this-page";
const MAX_LENGTH = 48;

/**
 * The visited path as `./posts/foo`, made safe to show. It is only ever
 * rendered as React text, which escapes it, so markup in the URL prints as
 * plain characters and never runs. Control and bidi-override characters are
 * dropped so a crafted URL can't break or reorder the line, and long paths
 * are cut.
 */
function readPath() {
  let path = window.location.pathname;
  try {
    path = decodeURIComponent(path);
  } catch {
    // Malformed percent-encoding: keep it encoded.
  }
  path = path
    .replace(/[\p{Cc}\p{Cf}]/gu, "")
    .replace(/\s+/g, " ")
    .replace(/\/+$/, "");
  if (!path || path === "/") return FALLBACK;
  if (path.length > MAX_LENGTH) path = `${path.slice(0, MAX_LENGTH - 1)}…`;
  return `.${path.startsWith("/") ? "" : "/"}${path}`;
}

const subscribe = () => () => {};

/**
 * `cd` into the page that doesn't exist, and zsh's answer. The static 404 page
 * is built once, so it renders `./this-page` and swaps in the real path in the
 * browser.
 */
export function MissingPath() {
  const path = useSyncExternalStore(subscribe, readPath, () => FALLBACK);
  return (
    <>
      <span className="text-accent">$</span> <Typed key={path} text={`cd ${path}`} delay={200} />
      <br />
      <span className="animate-fade-up inline-block break-all text-fg-subtle [animation-delay:1000ms]">
        cd: no such file or directory: {path}
      </span>
    </>
  );
}
