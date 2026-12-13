"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const ROUTE = "M50 300 L120 300 L120 220 L190 220 L190 150 L260 150 L300 120 L300 80 L360 80";

/** Stylised map with a route that draws itself in and a pulsing walker dot. */
export function WalkMap({ className, live = true }: { className?: string; live?: boolean }) {
  return (
    <svg viewBox="0 0 420 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of the walk route" className={cn("block w-full bg-map", className)}>
      <g className="stroke-street" strokeWidth={14} fill="none">
        <path d="M0 80H420M0 220H420M120 0V360M300 0V360M0 330 420 150" />
      </g>
      <rect x="150" y="110" width="120" height="80" rx="16" className="fill-fresh/20" />
      <motion.path
        d={ROUTE}
        className="stroke-fresh"
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, ease: "easeOut", repeat: live ? Infinity : 0, repeatType: "reverse", repeatDelay: 1 }}
      />
      <circle cx="50" cy="300" r="7" className="fill-ink" />
      {live && (
        <motion.circle
          cx="360" cy="80" r="8" fill="none" className="stroke-brand" strokeWidth={3}
          animate={{ r: [8, 24], opacity: [1, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      )}
      <circle cx="360" cy="80" r="9" className="fill-brand" />
    </svg>
  );
}
