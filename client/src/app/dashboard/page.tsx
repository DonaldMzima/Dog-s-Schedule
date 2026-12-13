import Link from "next/link";
import { Plus, Route } from "lucide-react";
import { MotionDiv } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Avatar, Badge, Card, Stat } from "@/components/ui/card";
import { WalkMap } from "@/components/walk-map";
import { getSessionUser } from "@/lib/auth";
import { alerts, lanes, type WalkStatus } from "@/lib/demo";
import { cn } from "@/lib/utils";

export const metadata = { title: "Today" };

const tone = { Done: "mint", Live: "amber", "Up next": "muted" } as const satisfies Record<WalkStatus, string>;

export default async function TodayPage() {
  const user = await getSessionUser();
  const all = lanes.flatMap((l) => l.walks);
  const count = (s: WalkStatus) => all.filter((w) => w.status === s).length;
  const today = new Intl.DateTimeFormat("en-ZA", { weekday: "long", day: "numeric", month: "long" }).format(new Date());

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={today} title={`Good morning, ${user.name}`}>
        <Button variant="outline"><Route className="size-4" aria-hidden /> Optimise routes</Button>
        <Button asChild><Link href="/dashboard/schedule"><Plus className="size-4" aria-hidden /> New walk</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Walks today" value={all.length} />
        <Stat label="Done" value={count("Done")} tone="mint" />
        <Stat label="Live right now" value={count("Live")} tone="amber" />
        <Stat label="Booking requests" value={1} />
      </div>

      <div className="flex flex-wrap gap-5">
        <section className="min-w-0 flex-[3_1_600px]">
          <h2 className="mb-3.5 text-xl font-semibold">Walker lanes</h2>
          <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
            {lanes.map((lane, li) => (
              <Card key={lane.walker} className="flex flex-col gap-2.5 p-3.5">
                <div className="flex items-center gap-2.5">
                  <Avatar name={lane.walker} />
                  <div>
                    <p className="font-semibold">{lane.walker}</p>
                    <p className="text-sm text-muted">{lane.area} · {lane.walks.length} walks</p>
                  </div>
                </div>
                {lane.walks.map((w, i) => (
                  <MotionDiv
                    key={w.time}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: li * 0.1 + i * 0.06 }}
                    className={cn("rounded-xl border bg-surface-2 p-3.5", w.status === "Live" ? "border-amber" : "border-line")}
                  >
                    <div className="flex justify-between text-sm text-muted">{w.time}<Badge tone={tone[w.status]}>{w.status}</Badge></div>
                    <p className="mt-1.5 font-semibold">{w.dogs}</p>
                    <p className="text-sm text-muted">{w.service}</p>
                  </MotionDiv>
                ))}
              </Card>
            ))}
          </div>
        </section>

        <aside className="flex min-w-0 flex-[1_1_280px] flex-col gap-4">
          <Card className="overflow-hidden">
            <WalkMap className="h-48" />
            <div className="p-4">
              <p className="font-semibold">{count("Live")} walkers out</p>
              <p className="text-sm text-muted">All walks running on time</p>
            </div>
          </Card>
          <Card className="p-4">
            <h3 className="font-semibold">Needs your attention</h3>
            <ul className="mt-3 space-y-3 text-sm">
              {alerts.map((a) => (
                <li key={a.text} className="flex gap-2.5">
                  <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", a.tone === "amber" ? "bg-amber" : "bg-muted")} />
                  {a.text}
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
