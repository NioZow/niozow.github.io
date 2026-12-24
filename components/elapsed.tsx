"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";

const DAY_MS = 86_400_000;

/** Whole months from `since` to `now`, counting a month only once its day is reached. */
function monthsBetween(since: Date, now: Date) {
  const months = (now.getUTCFullYear() - since.getUTCFullYear()) * 12 + now.getUTCMonth() - since.getUTCMonth();
  return now.getUTCDate() < since.getUTCDate() ? months - 1 : months;
}

/** Today as a day number, so the snapshot only changes once a day. */
const today = () => Math.floor(Date.now() / DAY_MS);
const subscribe = () => () => {};

/**
 * Time elapsed since a date, worked out in the visitor's browser so it stays
 * current on a static site. The build's date is rendered first, then replaced
 * on load.
 *
 * - `years`: the number of whole years, such as `5`.
 * - `uptime`: years and months, the way fastfetch prints uptime, such as
 *   `5 years, 6 months`.
 */
export function Elapsed({
  since,
  builtOn,
  locale,
  format,
}: {
  /** ISO date, such as 2021-06-01. */
  since: string;
  /** The build's day number (`Math.floor(Date.now() / 86_400_000)` on the server). */
  builtOn: number;
  locale: Locale;
  format: "years" | "uptime";
}) {
  const day = useSyncExternalStore(subscribe, today, () => builtOn);
  const months = monthsBetween(new Date(since), new Date(day * DAY_MS));
  const years = Math.floor(months / 12);
  if (format === "years") return <>{years}</>;

  const unit = (value: number, unit: "year" | "month") =>
    new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "long" }).format(value);
  const parts = [years > 0 && unit(years, "year"), months % 12 > 0 && unit(months % 12, "month")].filter(Boolean);
  return <>{parts.length ? parts.join(", ") : unit(0, "month")}</>;
}
