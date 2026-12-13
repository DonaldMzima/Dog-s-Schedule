import Link from "next/link";
import { Empty } from "@/components/empty";
import { Reveal } from "@/components/motion";
import { ThemeToggle } from "@/components/theme";
import { Button } from "@/components/ui/button";
import { Avatar, Badge, Card } from "@/components/ui/card";
import { WalkMap } from "@/components/walk-map";
import { getSessionUser } from "@/lib/auth";
import { addDays, formatDate, getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";

export const metadata = { title: "Home" };

export default async function PortalHome() {
  const user = await getSessionUser();
  const today = await getToday();
  const walks = await listSchedules(addDays(today, -60), addDays(today, 60));
  const upcoming = walks.filter((w) => w.date >= today && !w.isCompleted);
  const recent = walks.filter((w) => w.isCompleted).toReversed().slice(0, 5);
  const next = upcoming[0];

  return (
    <div>
      <div className="relative">
        <WalkMap className="h-[300px]" live={next?.date === today} />
        <div className="absolute inset-x-5 top-5 flex items-center justify-between">
          <span className="rounded-full border border-line bg-bg/85 px-3.5 py-2 text-sm font-semibold backdrop-blur">Hi {user.name}</span>
          <ThemeToggle />
        </div>
      </div>
      <div className="relative -mt-7 space-y-5 rounded-t-3xl bg-bg p-5">
        <div className="mx-auto h-1 w-10 rounded bg-line" />
        {next ? (
          <Reveal>
            <p className="text-sm text-muted">{next.date === today ? "Today" : "Next walk"}</p>
            <h1 className="text-2xl font-bold">{next.dog} · {formatDate(next.date)}</h1>
            <div className="mt-3 flex items-center gap-3">
              <Avatar name={next.person} className="size-11" />
              <div><p className="font-semibold">{next.person}</p><p className="text-sm text-muted">Your walker</p></div>
            </div>
          </Reveal>
        ) : (
          <Empty title="No walks booked" text="Book your next walk in a few taps." cta={false} />
        )}
        <Button className="w-full" size="lg" asChild><Link href="/portal/book">Book a walk</Link></Button>

        {upcoming.length > 1 && (
          <section>
            <h2 className="text-lg font-semibold">Coming up</h2>
            <ul>{upcoming.slice(1, 6).map((w) => (
              <li key={w.id} className="flex justify-between border-b border-line py-2.5 text-sm last:border-0">
                <span className="font-medium">{w.dog}</span><span className="text-muted">{formatDate(w.date)} · {w.person}</span>
              </li>
            ))}</ul>
          </section>
        )}

        {recent.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold">Recent walks</h2>
            <div className="mt-2 space-y-2">{recent.map((w) => (
              <Link key={w.id} href={`/portal/report/${w.id}`}>
                <Card className="flex items-center justify-between p-3.5 hover:border-brand">
                  <div><p className="font-semibold">{w.dog}</p><p className="text-sm text-muted">{formatDate(w.date)} · {w.person}</p></div>
                  <Badge tone="fresh">Done</Badge>
                </Card>
              </Link>
            ))}</div>
          </section>
        )}
      </div>
    </div>
  );
}
