import type { Locale } from "@/i18n/config";
import type { ReactNode } from "react";
import { fastfetch, id, shell, startedOn } from "@/content/whoami";
import { projects } from "@/content/portfolio";
import { buildDay } from "@/lib/format";
import { Elapsed } from "./elapsed";
import { LINE_MS, typedAt } from "@/lib/typing";
import { Mascot } from "./mascot";
import { Replay, Typed } from "./typed";

/** `noah@nioz:~$ command`, as a shell would print it. */
export function Prompt({
  command,
  path = "~",
  cursor = false,
  delay,
  className = "",
}: {
  command?: string;
  path?: string;
  cursor?: boolean;
  /** Milliseconds before the command starts typing. */
  delay?: number;
  className?: string;
}) {
  return (
    <p className={`font-mono text-sm ${className}`}>
      <span className="font-semibold text-accent">
        {shell.user}@{shell.host}
      </span>
      <span className="text-fg-subtle">:</span>
      <span className="text-fg-muted">{path}</span>
      <span className="text-fg-subtle">$ </span>
      {command && (
        <span className="text-fg">
          <Typed text={command} delay={delay} />
        </span>
      )}
      {cursor && <span aria-hidden className="cursor" />}
    </p>
  );
}

/** A terminal window: title bar with three dots, then the content. */
export function TerminalWindow({
  title = `${shell.user}@${shell.host}: ~`,
  children,
  className = "",
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`terminal overflow-hidden rounded-2xl border border-border ${className}`}>
      <div className="flex items-center gap-2 border-b border-border bg-surface/60 px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-3 rounded-full bg-accent-solid" />
          <span className="size-3 rounded-full bg-border-strong" />
          <span className="size-3 rounded-full bg-border-strong" />
        </span>
        <span className="flex-1 text-center font-mono text-xs text-fg-subtle">{title}</span>
        <span aria-hidden className="w-[3.25rem]" />
      </div>
      <div className="space-y-4 p-5 sm:p-6">{children}</div>
    </div>
  );
}

/** The output of `id`. */
export function IdOutput({ className = "" }: { className?: string }) {
  const [primary] = id.groups;
  return (
    <p className={`font-mono text-xs text-fg-muted [overflow-wrap:anywhere] sm:text-sm ${className}`}>
      <Pair name="uid" value={id.uid} label={shell.user} />{" "}
      <Pair name="gid" value={primary.gid} label={primary.name} />{" "}
      <span className="text-fg-subtle">groups=</span>
      {id.groups.map((g, i) => (
        <span key={g.gid}>
          {i > 0 && (
            <>
              <span className="text-fg-subtle">,</span>
              <wbr />
            </>
          )}
          {g.gid}
          <span className="text-fg-subtle">(</span>
          <span className="text-accent">{g.name}</span>
          <span className="text-fg-subtle">)</span>
        </span>
      ))}
    </p>
  );
}

function Pair({ name, value, label }: { name: string; value: number; label: string }) {
  return (
    <span>
      <span className="text-fg-subtle">{name}=</span>
      {value}
      <span className="text-fg-subtle">(</span>
      <span className="text-accent">{label}</span>
      <span className="text-fg-subtle">)</span>
    </span>
  );
}

const swatches = [
  "bg-zinc-950 dark:bg-zinc-800",
  "bg-red-950",
  "bg-red-800",
  "bg-red-600",
  "bg-red-400",
  "bg-zinc-500",
  "bg-zinc-300",
  "bg-zinc-100",
];

/** Style that makes an output line print `at` ms into its session (see .line-in). */
function at(ms: number) {
  return { "--at": ms } as React.CSSProperties;
}

/** `id` and its output, replayed in a loop. */
export function IdSession({ delay = 150, className = "" }: { delay?: number; className?: string }) {
  const printed = typedAt("id", delay) + 200;
  return (
    <Replay className={`space-y-1 ${className}`}>
      <Prompt command="id" delay={delay} />
      <div className="line-in" style={at(printed)}>
        <IdOutput />
      </div>
    </Replay>
  );
}

/**
 * A fastfetch run, replayed in a loop: the command types, then Tux and the
 * setup and interests print line by line.
 */
export function Fastfetch({ locale, postCount }: { locale: Locale; postCount: number }) {
  const computed: { key: string; value: ReactNode }[] = [
    { key: "Uptime", value: <Elapsed since={startedOn} builtOn={buildDay()} locale={locale} format="uptime" /> },
    { key: "Packages", value: `${postCount} (posts), ${projects.length} (projects)` },
  ];
  const rows = fastfetch.flatMap((row) => {
    const value = typeof row.value === "string" ? row.value : row.value[locale];
    return row.key === "Kernel" ? [{ key: row.key, value }, ...computed] : [{ key: row.key, value }];
  });
  const login = `${shell.user}@${shell.host}`;

  // Output starts once the command is typed; line i prints LINE_MS after line i - 1.
  const outputAt = typedAt("fastfetch") + 200;
  const line = (i: number) => at(outputAt + i * LINE_MS);
  const lastLine = rows.length + 4;

  return (
    <TerminalWindow>
      <Replay className="space-y-4">
        <Prompt command="fastfetch" />
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
          {/* fastfetch prints the distro logo here; this distro's logo is Tux. */}
          <div className="line-in mx-auto w-40 sm:w-full" style={line(0)}>
            <Mascot alt="" priority={false} className="max-w-[11rem]" />
          </div>
          <div className="min-w-0 font-mono text-xs leading-relaxed sm:text-sm">
            <p className="line-in font-semibold" style={line(1)}>
              <span className="text-accent">{shell.user}</span>
              <span className="text-fg-subtle">@</span>
              <span className="text-accent">{shell.host}</span>
            </p>
            <p aria-hidden className="line-in text-fg-subtle" style={line(2)}>
              {"-".repeat(login.length)}
            </p>
            <dl>
              {rows.map((row, i) => (
                <div key={row.key} className="line-in flex gap-2" style={line(3 + i)}>
                  <dt className="shrink-0 font-semibold text-accent">{row.key}:</dt>
                  <dd className="min-w-0 text-fg-muted">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div aria-hidden className="line-in mt-4 flex" style={line(3 + rows.length)}>
              {swatches.map((color) => (
                <span key={color} className={`h-4 w-6 ${color}`} />
              ))}
            </div>
          </div>
        </div>
        <div className="line-in" style={line(lastLine)}>
          <Prompt cursor />
        </div>
      </Replay>
    </TerminalWindow>
  );
}
