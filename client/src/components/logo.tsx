import Link from "next/link";
import { cn } from "@/lib/utils";

/** Ambletail mark: a paw print inside a brand-coloured circle. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-8 -8 64 64" aria-hidden className={cn("size-9 shrink-0 text-on-brand", className)}>
      <circle cx="24" cy="24" r="32" className="fill-brand" />
      <g fill="currentColor">
      <ellipse cx="9.6" cy="22.4" rx="4.1" ry="5.3" transform="rotate(-22 9.6 22.4)" />
      <ellipse cx="18.2" cy="12.6" rx="4.6" ry="5.9" transform="rotate(-7 18.2 12.6)" />
      <ellipse cx="29.8" cy="12.6" rx="4.6" ry="5.9" transform="rotate(7 29.8 12.6)" />
      <ellipse cx="38.4" cy="22.4" rx="4.1" ry="5.3" transform="rotate(22 38.4 22.4)" />
      <path d="M24 24.2c-4.4 0-7.6 3.4-9.9 7.2-2.1 3.5-2.6 7.6.6 9.4 2.7 1.5 5.4-.6 9.3-.6s6.6 2.1 9.3.6c3.2-1.8 2.7-5.9.6-9.4-2.3-3.8-5.5-7.2-9.9-7.2z" />
      </g>
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
      <LogoMark />
      Ambletail
    </Link>
  );
}
