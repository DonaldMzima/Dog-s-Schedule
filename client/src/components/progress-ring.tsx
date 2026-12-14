/** "Done of total" ring for the walker's day. */
export function ProgressRing({ done, total }: { done: number; total: number }) {
  const circ = 2 * Math.PI * 26;
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label={`${done} of ${total} walks done`}>
      <circle cx="32" cy="32" r="26" className="stroke-line" strokeWidth="7" fill="none" />
      <circle cx="32" cy="32" r="26" className="stroke-fresh" strokeWidth="7" fill="none" strokeLinecap="round"
        transform="rotate(-90 32 32)" strokeDasharray={circ} strokeDashoffset={circ * (1 - done / total)} />
      <text x="32" y="37" textAnchor="middle" className="fill-ink font-display text-[15px] font-bold">{done}/{total}</text>
    </svg>
  );
}
