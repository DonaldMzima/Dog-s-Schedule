import { MotionDiv, NumberTicker } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Avatar, Card, Stat } from "@/components/ui/card";
import { services, walkers, weeklyWalks } from "@/lib/demo";

export const metadata = { title: "Insights" };

export default function InsightsPage() {
  const max = Math.max(...weeklyWalks.map((w) => w.walks));
  const last = weeklyWalks.at(-1)!.walks;
  const growth = Math.round((last / weeklyWalks[0].walks - 1) * 100);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Last 10 weeks" title="Insights">
        <Button variant="outline">Export report</Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Walks this week" value={<NumberTicker value={last} />} note="+7 on last week" />
        <Stat label="Kilometres walked" value={<NumberTicker value={286} />} note="+19 on last week" />
        <Stat label="Active clients" value={8} note="1 on trial" />
        <Stat label="Cancellations" value={3} note="2 for rain" />
      </div>

      <div className="flex flex-wrap gap-5">
        <Card className="min-w-0 flex-[2_1_560px] p-6">
          <h2 className="text-xl font-semibold">Walks per week</h2>
          <p className="text-sm text-muted">Up {growth}% over 10 weeks</p>
          <div className="mt-6 flex h-64 items-end gap-3" role="img" aria-label={`Walks per week rose from ${weeklyWalks[0].walks} to ${last}`}>
            {weeklyWalks.map((w, i) => (
              <div key={w.week} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                {i === weeklyWalks.length - 1 && <span className="text-sm font-bold text-amber-ink">{w.walks}</span>}
                <MotionDiv
                  className={i === weeklyWalks.length - 1 ? "w-full rounded-md bg-amber" : "w-full rounded-md bg-line"}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(w.walks / max) * 85}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                />
                <span className="text-xs text-muted">{w.week}</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
          <Card className="p-6">
            <h2 className="text-xl font-semibold">Top services</h2>
            <ul className="mt-4 space-y-3.5">
              {services.map((s, i) => (
                <li key={s.name}>
                  <div className="flex justify-between text-sm"><span>{s.name}</span><span className="text-muted">{s.share}%</span></div>
                  <div className="mt-1.5 h-2.5 rounded-full bg-surface-2">
                    <MotionDiv className={["h-full rounded-full bg-amber", "h-full rounded-full bg-mint", "h-full rounded-full bg-muted"][i]}
                      initial={{ width: 0 }} whileInView={{ width: `${s.share}%` }} viewport={{ once: true }} transition={{ duration: 0.7 }} />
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
                  <div className="flex-1"><p className="font-semibold">{w.name}</p><p className="text-sm text-muted">{w.walks} walks this week</p></div>
                  <div className="text-right"><p className="font-semibold text-mint">{w.onTime}</p><p className="text-xs text-muted">on time</p></div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
