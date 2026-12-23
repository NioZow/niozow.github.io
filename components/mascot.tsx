"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { MASCOT } from "@/lib/assets";
import { CYCLE_MS } from "@/lib/typing";

/** Tux in a slowly turning red ring; tilts toward the pointer. */
export function Mascot({
  alt,
  priority = true,
  className = "max-w-[22rem]",
}: {
  alt: string;
  /** Load it first: true for the hero, false elsewhere. */
  priority?: boolean;
  /** Size of the whole thing; it scales with its width. */
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-1, 1], [10, -10]), { stiffness: 120, damping: 14 });
  const rotateY = useSpring(useTransform(x, [-1, 1], [-14, 14]), { stiffness: 120, damping: 14 });

  return (
    <div
      className={`relative mx-auto aspect-square w-full [perspective:900px] ${className}`}
      onPointerMove={(e) => {
        if (reduce) return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - box.left) / box.width) * 2 - 1);
        y.set(((e.clientY - box.top) / box.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {/* Glow */}
      <div aria-hidden className="absolute inset-[12%] rounded-full bg-[var(--glow)] blur-3xl" />
      {/* Turning ring */}
      <div
        aria-hidden
        // One turn per CYCLE_MS: the fastfetch card replays each time the ring is back at the top.
        style={{ animationDuration: `${CYCLE_MS}ms` }}
        className="ring-spin absolute inset-0 rounded-full p-px [background:conic-gradient(from_0deg,transparent_0deg,var(--accent)_70deg,transparent_140deg,transparent_220deg,var(--border-strong)_290deg,transparent_360deg)] [mask:radial-gradient(farthest-side,transparent_calc(100%-1.5px),#000_calc(100%-1px))]"
      />
      {/* Dashed inner orbit */}
      <div aria-hidden className="absolute inset-[9%] rounded-full border border-dashed border-border-strong/70" />
      {/* Orbiting dot */}
      <div aria-hidden className="ring-spin absolute inset-[9%] [animation-direction:reverse] [animation-duration:11s]">
        <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_14px_var(--accent)]" />
      </div>
      <motion.div style={{ rotateX, rotateY }} className="absolute inset-[16%] [transform-style:preserve-3d]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={MASCOT.large}
          alt={alt}
          width={640}
          height={640}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? undefined : "lazy"}
          className="bob size-full rounded-full object-cover shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-border-strong"
        />
      </motion.div>
    </div>
  );
}
