import { Empty } from "@/components/empty";
import { MotionDiv, NumberTicker } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { Avatar, Card, Stat } from "@/components/ui/card";
import { addDays, formatDate, mondayOf, getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";
import { dogsOf, groupBy, pct } from "@/lib/stats";

export const metadata = { title: "Insights" };

const WEEKS = 10;
const signed = (n: number) => `${n >= 0 ? "+" : ""}${n} on last week`;

export default async function InsightsPage() {
  const today = await getToday();
  const thisMonday = mondayOf(today);
  const start = addDays(thisMonday, -7 * (WEEKS - 1));
  const walks = await listSchedules(start, addDays(thisMonday, 6));

  const weeks = Array.from({ length: WEEKS }, (_, i) => {
    const from = addDays(start, i * 7);
    return { from, walks: walks.filter((w) => w.date >= from && w.date <= addDays(from, 6)).length };
  });
  const [prev, last] = [weeks.at(-2)!.walks, weeks.at(-1)!.walks];
  const max = Math.max(1, ...weeks.map((w) => w.walks));

  const past = walks.filter((w) => w.date <= today);
  const missed = past.filter((w) => w.date < today && !w.isCompleted).length;
  const activeDogs = new Set(past.filter((w) => w.date >= addDays(today, -30)).flatMap(dogsOf)).size;

  const dogCounts = [...groupBy(walks.flatMap((w) => dogsOf(w)), (d) => d)].map(([name, l]) => ({ name, n: l.length })).sort((a, b) => b.n - a.n).slice(0, 5);
  const walkers = [...groupBy(walks, (w) => w.person)]
    .map(([name, l]) => ({ name, total: l.length, rate: pct(l.filter((w) => w.isCompleted).length, l.filter((w) => w.date <= today).length) }))
    .sort((a, b) => b.total - a.total);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={`Last ${WEEKS} weeks · since ${formatDate(start, { day: "numeric", month: "short" })}`} title="Insights" />

      {walks.length === 0 ? (
        <Empty title="No walks in the last 10 weeks" text="Insights fill in as you add and complete walks." />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat label="Walks this week" value={<NumberTicker value={last} />} note={signed(last - prev)} />
            <Stat label="Completion rate" value={<><NumberTicker value={pct(past.length - missed, past.length)} />%</>} tone="fresh" note="of walks up to today" />
            <Stat label="Active dogs" value={<NumberTicker value={activeDogs} />} note="walked in the last 30 days" />
            <Stat label="Missed walks" value={missed} tone={missed ? "brand" : undefined} note="past walks not marked done" />
          </div>

          <div className="flex flex-wrap gap-5">
            <Card className="min-w-0 flex-[2_1_560px] self-start p-6">
              <h2 className="text-xl font-semibold">Walks per week</h2>
              <p className="text-sm text-muted">{walks.length} walks in total</p>
              <div className="mt-6 flex h-64 items-end gap-3" role="img" aria-label={`Walks per week, from ${weeks[0].walks} to ${last}`}>
                {weeks.map((w, i) => {
                  const current = i === WEEKS - 1;
                  return (
                    <div key={w.from} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                      <span className={current ? "text-sm font-bold text-brand-ink" : "text-xs text-muted"}>{w.walks}</span>
                      <MotionDiv className={current ? "w-full rounded-md bg-brand" : "w-full rounded-md bg-line"}
                        initial={{ height: 0 }} whileInView={{ height: `${(w.walks / max) * 80}%` }} viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.05 }} />
                      <span className="text-[11px] text-muted">{formatDate(w.from, { day: "numeric", month: "short" })}</span>
                    </div>
                  );
                })}
              </div>
            </Card>

            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
              <Card className="p-6">
                <h2 className="text-xl font-semibold">Most walked dogs</h2>
                <ul className="mt-4 space-y-3.5">
                  {dogCounts.map((d, i) => (
                    <li key={d.name}>
                      <div className="flex justify-between text-sm"><span>{d.name}</span><span className="text-muted">{d.n} walks</span></div>
                      <div className="mt-1.5 h-2.5 rounded-full bg-surface-2">
                        <MotionDiv className={i === 0 ? "h-full rounded-full bg-brand" : "h-full rounded-full bg-fresh"}
                          initial={{ width: 0 }} whileInView={{ width: `${(d.n / dogCounts[0].n) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.7 }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card className="p-6">
                <h2 className="text-xl font-semibold">Walkers</h2>
                <ul className="mt-2">
                  {walkers.map((w) => (
                    <li key={w.name} className="flex items-center gap-3 border-b border-line py-2.5 last:border-0">
                      <Avatar name={w.name} className="bg-surface-2 text-ink" />
                      <div className="flex-1"><p className="font-semibold">{w.name}</p><p className="text-sm text-muted">{w.total} walks</p></div>
                      <div className="text-right"><p className="font-semibold text-fresh">{w.rate}%</p><p className="text-xs text-muted">done</p></div>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
