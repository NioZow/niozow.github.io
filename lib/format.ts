import { localeTags, type Locale } from "@/i18n/config";
import { TIME_ZONE } from "./site";

/** Parses `YYYY-MM-DD` as noon UTC so the day never shifts across time zones. */
export function parseDate(date: string): Date {
  return new Date(`${date}T12:00:00Z`);
}

export function formatDate(
  date: string,
  locale: Locale,
  style: "long" | "short" = "long",
): string {
  return new Intl.DateTimeFormat(localeTags[locale], {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: style === "long" ? "long" : "short",
    day: "numeric",
  }).format(parseDate(date));
}

/** Today as a day number since the epoch, for `Elapsed`'s `builtOn`. Called at build time on the server. */
export const buildDay = () => Math.floor(Date.now() / 86_400_000);
