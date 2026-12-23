export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-border">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pt-24">
        {eyebrow && (
          <p className="animate-fade-up font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        )}
        <h1 className="animate-fade-up mt-3 font-display text-5xl font-bold tracking-tight font-condensed text-fg [animation-delay:60ms] sm:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="animate-fade-up mt-5 max-w-2xl text-lg text-fg-muted [animation-delay:120ms]">{description}</p>
        )}
        {children}
      </div>
    </div>
  );
}

export function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.16em] text-fg-muted">
        <span aria-hidden className="draw-line h-px w-8 bg-accent" />
        {children}
      </h2>
      {action}
    </div>
  );
}
