import Link from "next/link";
import { cn } from "@/lib/utils";

/** Ambletail mark: a trail of steps that curls up into a wagging tail. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("size-[30px] shrink-0", className)}>
      <rect width="48" height="48" rx="14" fill="#A98BFF" />
      <circle cx="11" cy="37" r="2.6" fill="#160F22" />
      <circle cx="17.5" cy="32.5" r="2.6" fill="#160F22" />
      <path d="M23 27.5c4.5-3 5-10.5 10-12 4.2-1.3 6.8 2.5 4.8 5.6-1.4 2.2-4.4 2-5.2-.2" fill="none" stroke="#160F22" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="38.6" cy="11.5" r="2.4" fill="#C8F169" />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group flex items-center gap-2.5 font-display text-xl font-bold">
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
      Ambletail
    </Link>
  );
}
