import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 font-display text-xl font-bold">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden>
        <circle cx="16" cy="16" r="15" fill="var(--brand)" />
        <g fill="var(--on-brand)">
          <circle cx="16" cy="19" r="5" /><circle cx="9.5" cy="12" r="2.5" /><circle cx="14" cy="8.5" r="2.5" />
          <circle cx="18.5" cy="8.5" r="2.5" /><circle cx="23" cy="12" r="2.5" />
        </g>
      </svg>
      Ambletail
    </Link>
  );
}
