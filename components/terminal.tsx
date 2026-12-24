import type { Locale } from "@/i18n/config";
import type { ReactNode } from "react";
import { getDictionary } from "@/i18n/config";
import { fastfetch, id, interests, shell, startedOn } from "@/content/whoami";
import { projects } from "@/content/portfolio";
import { buildDay } from "@/lib/format";
import { Elapsed } from "./elapsed";
import { CYCLE_MS, LINE_MS, TYPE_DELAY_MS, typedAt } from "@/lib/typing";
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

/** Pause between a prompt showing up and its command starting to type. */
const THINK_MS = 250;
/** Pause between a command being typed and its output. */
const OUTPUT_MS = 120;

/**
 * Hands out the times of a terminal session in order: each command types
 * after the previous output, and each output line prints LINE_MS after the
 * one before.
 */
function sessionClock() {
  let now = 0;
  return {
    /** A new prompt: when it appears, and when its command starts typing. */
    command(text: string, think = THINK_MS) {
      const shown = now;
      const delay = now + think;
      now = typedAt(text, delay) + OUTPUT_MS;
      return { shown: at(shown), delay };
    },
    /** The next output line. */
    line() {
      const t = now;
      now += LINE_MS;
      return at(t);
    },
    get end() {
      return now;
    },
  };
}

/** Sorts names the way `ls` does: alphabetically, case ignored. */
function lsSort<T>(items: T[], name: (item: T) => string, locale: Locale) {
  return [...items].sort((a, b) => name(a).localeCompare(name(b), locale, { sensitivity: "base" }));
}

/** One step of the session: a prompt with its command, typed at `time.delay`. */
function Step({ command, path, time }: { command: string; path?: string; time: { shown: React.CSSProperties; delay: number } }) {
  return (
    <div className="line-in" style={time.shown}>
      <Prompt command={command} path={path} delay={time.delay} />
    </div>
  );
}

/** `ls` output: names side by side, wrapping like a narrow terminal. */
function LsLine({ style, children }: { style: React.CSSProperties; children: ReactNode }) {
  return (
    <p className="line-in flex flex-wrap gap-x-4 gap-y-0.5 font-mono text-xs sm:text-sm" style={style}>
      {children}
    </p>
  );
}

/**
 * The whoami terminal, replayed in a loop: fastfetch prints Tux and the
 * setup, then `ls ~/interests` lists the interests, and the projects get
 * listed and their READMEs read, one command after another.
 */
export function Fastfetch({ locale, postCount }: { locale: Locale; postCount: number }) {
  const t = getDictionary(locale);
  const computed: { key: string; value: ReactNode }[] = [
    { key: "Uptime", value: <Elapsed since={startedOn} builtOn={buildDay()} locale={locale} format="uptime" /> },
    { key: "Packages", value: `${postCount} (posts), ${projects.length} (projects)` },
  ];
  const rows = fastfetch.flatMap((row) => {
    const value = typeof row.value === "string" ? row.value : row.value[locale];
    return row.key === "Kernel" ? [{ key: row.key, value }, ...computed] : [{ key: row.key, value }];
  });
  const login = `${shell.user}@${shell.host}`;

  const interestNames = lsSort(
    interests.map((name) => (typeof name === "string" ? name : name[locale])),
    (name) => name,
    locale,
  );
  const projectDir = "~/projects";
  const listing = lsSort(
    [{ name: "README.md" } as { name: string; source?: string }, ...projects],
    (entry) => entry.name,
    locale,
  );
  // ~/projects/README.md: the note, then a section per described project,
  // with a blank line before and after every heading, in the order written.
  type ReadmeLine = { text: string; heading?: boolean; source?: string };
  const blank: ReadmeLine = { text: "" };
  const readme: ReadmeLine[] = [{ text: t.projects.publicNote }];
  for (const p of projects) {
    if (!p.readme) continue;
    readme.push(blank, { text: p.name, heading: true, source: p.source }, blank, { text: p.readme[locale] });
  }

  // Every time is computed here, in the order things print.
  const clock = sessionClock();
  const fetch = clock.command("fastfetch", TYPE_DELAY_MS);
  const logo = clock.line();
  const title = clock.line();
  const rule = clock.line();
  const rowTimes = rows.map(() => clock.line());
  const colors = clock.line();
  const lsInterests = clock.command("ls ~/interests");
  const interestsLine = clock.line();
  const cd = clock.command(`cd ${projectDir}`);
  const ls = clock.command("ls");
  const lsLine = clock.line();
  const cat = clock.command("cat README.md");
  const readmeTimes = readme.map(() => clock.line());
  const idle = clock.line();
  if (process.env.NODE_ENV !== "production" && clock.end > CYCLE_MS) {
    console.warn(`The whoami terminal session (${clock.end} ms) is longer than one replay cycle (${CYCLE_MS} ms).`);
  }

  return (
    <TerminalWindow>
      <Replay className="space-y-4">
        <Prompt command="fastfetch" delay={fetch.delay} />
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
          {/* fastfetch prints the distro logo here; this distro's logo is Tux. */}
          <div className="line-in mx-auto w-40 sm:w-full" style={logo}>
            <Mascot alt="" priority={false} className="max-w-[11rem]" />
          </div>
          <div className="min-w-0 font-mono text-xs leading-relaxed sm:text-sm">
            <p className="line-in font-semibold" style={title}>
              <span className="text-accent">{shell.user}</span>
              <span className="text-fg-subtle">@</span>
              <span className="text-accent">{shell.host}</span>
            </p>
            <p aria-hidden className="line-in text-fg-subtle" style={rule}>
              {"-".repeat(login.length)}
            </p>
            <dl>
              {rows.map((row, i) => (
                <div key={row.key} className="line-in flex gap-2" style={rowTimes[i]}>
                  <dt className="shrink-0 font-semibold text-accent">{row.key}:</dt>
                  <dd className="min-w-0 text-fg-muted">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div aria-hidden className="line-in mt-4 flex" style={colors}>
              {swatches.map((color) => (
                <span key={color} className={`h-4 w-6 ${color}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <Step command="ls ~/interests" time={lsInterests} />
          <LsLine style={interestsLine}>
            {interestNames.map((name) => (
              <span key={name} className="text-fg-muted">
                {name}
              </span>
            ))}
          </LsLine>
        </div>

        <Step command={`cd ${projectDir}`} time={cd} />

        <div className="space-y-1">
          <Step command="ls" path={projectDir} time={ls} />
          <LsLine style={lsLine}>
            {listing.map((entry) =>
              entry.source ? (
                // Directories, coloured like ls colours them; each opens its repository.
                <a
                  key={entry.name}
                  href={entry.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {entry.name}
                </a>
              ) : (
                <span key={entry.name} className="text-fg-muted">
                  {entry.name}
                </span>
              ),
            )}
          </LsLine>
        </div>

        <div className="space-y-1">
          <Step command="cat README.md" path={projectDir} time={cat} />
          <div className="font-mono text-xs leading-relaxed sm:text-sm">
            {readme.map((line, i) =>
              line.heading ? (
                <p key={i} className="line-in font-semibold text-fg" style={readmeTimes[i]}>
                  <span className="text-accent"># </span>
                  {line.source ? (
                    <a href={line.source} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">
                      {line.text}
                    </a>
                  ) : (
                    line.text
                  )}
                </p>
              ) : (
                <p key={i} className="line-in text-fg-muted" style={readmeTimes[i]}>
                  {/* An empty line keeps its height, like a blank line in the file. */}
                  {line.text || "\u00a0"}
                </p>
              ),
            )}
          </div>
        </div>

        <div className="line-in" style={idle}>
          <Prompt path={projectDir} cursor />
        </div>
      </Replay>
    </TerminalWindow>
  );
}
