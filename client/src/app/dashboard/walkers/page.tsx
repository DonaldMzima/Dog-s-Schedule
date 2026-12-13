import { Empty } from "@/components/empty";
import { MotionDiv } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { Avatar, Badge, Card } from "@/components/ui/card";
import { WalkDialog } from "@/components/walk-dialog";
import { addDays, formatDate, getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";
import { dogsOf, groupBy, pct } from "@/lib/stats";

export const metadata = { title: "Walkers" };

export default async function WalkersPage() {
  const today = await getToday();
  const walks = await listSchedules(addDays(today, -30), addDays(today, 30));
  const suggestions = { walkers: [...new Set(walks.map((w) => w.person))], pets: [...new Set(walks.flatMap(dogsOf))] };

  const walkers = [...groupBy(walks.filter((w) => w.person !== "Unassigned"), (w) => w.person)].map(([name, list]) => {
    const past = list.filter((w) => w.date <= today);
    return {
      name,
      today: list.filter((w) => w.date === today),
      upcoming: list.filter((w) => w.date > today).length,
      done: past.filter((w) => w.isCompleted).length,
      rate: pct(past.filter((w) => w.isCompleted).length, past.length),
      pets: new Set(list.flatMap(dogsOf)).size,
      next: list.find((w) => w.date > today),
    };
  }).sort((a, b) => b.done - a.done);
  const unassigned = walks.filter((w) => w.person === "Unassigned" && w.date >= today);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={`${walkers.length} walkers · last and next 30 days`} title="Walkers" />

      {unassigned.length > 0 && (
        <Card className="border-brand p-5">
          <h2 className="font-semibold">{unassigned.length} booking{unassigned.length > 1 && "s"} need a walker</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {unassigned.map((w) => (
              <WalkDialog key={w.id} walk={w} suggestions={suggestions} className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-sm transition hover:border-brand">
                {w.dog} · {formatDate(w.date)}
              </WalkDialog>
            ))}
          </div>
        </Card>
      )}

      {walkers.length === 0 ? (
        <Empty title="No walkers yet" text="Walkers appear here as soon as you give them a walk." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {walkers.map((w, i) => (
            <MotionDiv key={w.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <Card className="h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5">
                <div className="flex items-center gap-3">
                  <Avatar name={w.name} className="size-12 text-lg" />
                  <div className="flex-1"><h2 className="text-lg font-semibold">{w.name}</h2><p className="text-sm text-muted">{w.pets} pets</p></div>
                  <Badge tone={w.today.length ? "brand" : "muted"}>{w.today.length ? `${w.today.length} today` : "Free today"}</Badge>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {[[w.done, "done"], [`${w.rate}%`, "on time"], [w.upcoming, "upcoming"]].map(([v, l]) => (
                    <div key={l} className="rounded-xl bg-surface-2 py-2.5"><p className="text-lg font-bold">{v}</p><p className="text-xs text-muted">{l}</p></div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted">{w.next ? <>Next: <span className="text-ink">{w.next.dog}</span> on {formatDate(w.next.date)}</> : "Nothing booked yet"}</p>
                <WalkDialog walk={{ person: w.name, dog: "", date: today }} suggestions={suggestions}
                  className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl border border-line text-sm font-semibold transition hover:border-brand hover:bg-surface-2">
                  Give {w.name} a walk
                </WalkDialog>
              </Card>
            </MotionDiv>
          ))}
        </div>
      )}
    </div>
  );
}
