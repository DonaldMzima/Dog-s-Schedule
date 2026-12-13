import Link from "next/link";
import { Search } from "lucide-react";
import { Empty } from "@/components/empty";
import { PageHeader } from "@/components/page-header";
import { WalkDialog } from "@/components/walk-dialog";
import { Avatar, Badge, Card } from "@/components/ui/card";
import { addDays, formatDate, getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";
import { pct, summariseDogs } from "@/lib/stats";
import { cn } from "@/lib/utils";

export const metadata = { title: "Clients and pets" };

export default async function ClientsPage({ searchParams }: PageProps<"/dashboard/clients">) {
  const { pet: picked, q } = await searchParams;
  const today = await getToday();
  const all = summariseDogs(await listSchedules(addDays(today, -365), addDays(today, 90)), today);
  const query = typeof q === "string" ? q.trim().toLowerCase() : "";
  const dogs = query ? all.filter((d) => [d.name, ...d.walkers].some((s) => s.toLowerCase().includes(query))) : all;
  const selected = all.find((d) => d.name === picked) ?? dogs[0];
  const active = (d: (typeof all)[number]) => Boolean(d.next || (d.last && d.last >= addDays(today, -30)));
  const walkers = new Set(all.flatMap((d) => d.walkers));
  const suggestions = { walkers: [...walkers].filter((w) => w !== "Unassigned"), pets: all.map((d) => d.name) };
  const primary = "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 font-semibold text-on-brand transition hover:bg-brand-hover active:scale-[.98]";

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={`${all.length} pets · ${walkers.size} walkers`} title="Clients and pets">
        <WalkDialog walk={{ person: "", dog: "", date: today }} suggestions={suggestions} className={primary}>+ New walk</WalkDialog>
      </PageHeader>

      {all.length === 0 ? (
        <Empty title="No pets yet" text="Every pet you add to a walk shows up here with its walk history." />
      ) : (
        <div className="flex flex-wrap gap-5">
          <section className="min-w-0 flex-[2_1_600px] space-y-3.5">
            <form className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-3">
              <Search className="size-4 text-muted" aria-hidden />
              <label htmlFor="q" className="sr-only">Search pets or walkers</label>
              <input id="q" name="q" defaultValue={query} placeholder="Search pets or walkers" className="flex-1 bg-transparent outline-none placeholder:text-muted" />
            </form>
            <Card className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="text-xs uppercase tracking-wide text-muted">
                  <tr className="[&>th]:px-4 [&>th]:py-3.5 [&>th]:font-semibold">
                    <th scope="col">Pet</th><th scope="col">Walked by</th><th scope="col">Walks</th>
                    <th scope="col">Last walk</th><th scope="col">Next walk</th><th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dogs.map((d) => (
                    <tr key={d.name} className={cn("border-t border-line hover:bg-surface-2 [&>td]:px-4 [&>td]:py-3", d.name === selected?.name && "bg-surface-2")}>
                      <th scope="row" className="px-4">
                        <Link href={`?pet=${encodeURIComponent(d.name)}${query ? `&q=${encodeURIComponent(query)}` : ""}`} className="flex items-center gap-2.5 font-semibold hover:text-brand-ink">
                          <Avatar name={d.name} className="size-7 text-xs" />{d.name}
                        </Link>
                      </th>
                      <td>{d.walkers.join(", ")}</td>
                      <td>{d.done}/{d.total}</td>
                      <td>{d.last ? formatDate(d.last) : "None"}</td>
                      <td>{d.next ? formatDate(d.next) : "None booked"}</td>
                      <td><Badge tone={active(d) ? "fresh" : "muted"}>{active(d) ? "Active" : "Inactive"}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {dogs.length === 0 && <p className="p-6 text-center text-sm text-muted">No dogs match &ldquo;{query}&rdquo;.</p>}
            </Card>
          </section>

          {selected && (
            <Card className="min-w-0 flex-[1_1_300px] self-start p-6">
              <div className="flex items-center gap-3.5">
                <Avatar name={selected.name} className="size-16 rounded-2xl font-display text-3xl" />
                <div><h2 className="text-2xl font-semibold">{selected.name}</h2><p className="text-sm text-muted">Walked by {selected.walkers.join(", ")}</p></div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                {[[selected.total, "walks"], [selected.done, "done"], [`${pct(selected.done, selected.total)}%`, "done rate"]].map(([v, l]) => (
                  <div key={l} className="rounded-xl bg-surface-2 py-2.5"><p className="text-xl font-bold">{v}</p><p className="text-xs text-muted">{l}</p></div>
                ))}
              </div>
              <h3 className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted">Walk history</h3>
              <ul className="mt-1">
                {selected.walks.slice(0, 8).map((w) => (
                  <li key={w.id} className="flex items-center justify-between gap-2 border-b border-line py-2 text-sm last:border-0">
                    <WalkDialog walk={w} suggestions={suggestions} className="text-left hover:text-brand-ink">{formatDate(w.date)} · {w.person}</WalkDialog>
                    <Badge tone={w.isCompleted ? "fresh" : w.date < today ? "danger" : "brand"}>
                      {w.isCompleted ? "Done" : w.date < today ? "Missed" : "Booked"}
                    </Badge>
                  </li>
                ))}
              </ul>
              <WalkDialog walk={{ person: selected.walkers[0] ?? "", dog: selected.name, date: today }} suggestions={suggestions} className={`${primary} mt-6 w-full`}>
                Book a walk for {selected.name}
              </WalkDialog>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
