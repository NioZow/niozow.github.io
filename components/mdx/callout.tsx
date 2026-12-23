import { AlertTriangle, Info, Lightbulb, OctagonAlert } from "lucide-react";

const variants = {
  note: { Icon: Info, className: "border-sky-500/40 bg-sky-500/[0.06] [--callout:var(--color-sky-600)] dark:[--callout:var(--color-sky-400)]" },
  tip: { Icon: Lightbulb, className: "border-emerald-500/40 bg-emerald-500/[0.06] [--callout:var(--color-emerald-700)] dark:[--callout:var(--color-emerald-400)]" },
  warning: { Icon: AlertTriangle, className: "border-amber-500/40 bg-amber-500/[0.07] [--callout:var(--color-amber-700)] dark:[--callout:var(--color-amber-400)]" },
  danger: { Icon: OctagonAlert, className: "border-accent/40 bg-accent-soft [--callout:var(--accent)]" },
} as const;

type Props = {
  type?: keyof typeof variants;
  title?: string;
  children: React.ReactNode;
};

/** Usage in MDX: `<Callout type="tip" title="Good to know">…</Callout>` */
export function Callout({ type = "note", title, children }: Props) {
  const { Icon, className } = variants[type];
  return (
    <aside className={`my-7 flex gap-3.5 rounded-xl border px-5 py-4 text-[0.95em] ${className}`}>
      <Icon aria-hidden className="mt-[0.3em] size-[1.1em] shrink-0 text-[var(--callout)]" />
      <div className="min-w-0 [&>:first-child]:mt-0 [&>:last-child]:mb-0 [&>p]:my-2">
        {title && <p className="font-semibold text-fg">{title}</p>}
        {children}
      </div>
    </aside>
  );
}
