import Link from "next/link";
import { cn } from "@/lib/utils";

/** Ambletail mark: a dog mid-walk with its tail wagging and the leash up to the walker's hand. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("size-[30px] shrink-0", className)}>
      <rect width="48" height="48" rx="14" fill="#A98BFF"/>
      <path d="M33.5 20.5C36 15 38.5 11.5 40.5 9" fill="none" stroke="#C8F169" strokeWidth="2.4" strokeLinecap="round"/>
      <circle cx="41.3" cy="7.6" r="2.6" fill="none" stroke="#C8F169" strokeWidth="2.2"/>
      <g fill="#160F22" stroke="#160F22" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 24.5C10.5 23 9.2 19 10.6 15.2" fill="none" strokeWidth="3.2"/>
      <rect x="12.5" y="21.5" width="21" height="9" rx="4.5" stroke="none"/>
      <path d="M28.5 24 L31 16.5 L36 15 L38.5 19 L34.5 25 Z" strokeWidth="1"/>
      <ellipse cx="35.2" cy="16.6" rx="4.6" ry="4" stroke="none"/>
      <path d="M38.5 15.8 L43 17.6 L41.8 20 L37.6 19.4 Z" strokeWidth="1.2"/>
      <path d="M33 13.4 C31.4 14.6 30.8 17.6 31.6 19.8 L34.4 15.6 Z" strokeWidth=".6"/>
      <path d="M30.2 29.5 L33.6 37.6" fill="none" strokeWidth="3.3"/>
      <path d="M27.6 29.8 L26.4 37.8" fill="none" strokeWidth="3.3"/>
      <path d="M17.4 29.8 L14 37.6" fill="none" strokeWidth="3.3"/>
      <path d="M15 29.5 L18.6 37.8" fill="none" strokeWidth="3.3"/>
      </g>
      <circle cx="36.6" cy="15.6" r="0.9" fill="#A98BFF"/>
      <path d="M7.2 13.2l-1.6-1.2M7.6 17.4l-2 .2" stroke="#160F22" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M8 41.5h3.5M15 41.5h3.5M22 41.5h3.5M29 41.5h3.5M36 41.5h3.5" stroke="#160F22" strokeWidth="1.6" strokeLinecap="round" opacity=".45"/>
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
