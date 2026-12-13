"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

/** Fades and lifts content in when it scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Counts up to a number once it is visible (Magic UI-style number ticker). */
export function NumberTicker({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const text = useTransform(count, (v) => v.toFixed(decimals));
  useEffect(() => {
    if (inView) return animate(count, value, { duration: 1.2, ease: "easeOut" }).stop;
  }, [inView, count, value]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

export const MotionDiv = motion.div;

/** Animated "done of total" ring. */
export function ProgressRing({ done, total }: { done: number; total: number }) {
  const circ = 2 * Math.PI * 26;
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label={`${done} of ${total} walks done`}>
      <circle cx="32" cy="32" r="26" className="stroke-line" strokeWidth="7" fill="none" />
      <motion.circle
        cx="32" cy="32" r="26" className="stroke-fresh" strokeWidth="7" fill="none" strokeLinecap="round"
        transform="rotate(-90 32 32)" strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: circ * (1 - done / total) }} transition={{ duration: 1 }}
      />
      <text x="32" y="37" textAnchor="middle" className="fill-ink font-display text-[15px] font-bold">{done}/{total}</text>
    </svg>
  );
}
