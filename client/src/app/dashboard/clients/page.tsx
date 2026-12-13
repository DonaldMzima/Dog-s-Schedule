import { Search } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Avatar, Badge, Card } from "@/components/ui/card";
import { clients, type ClientStatus } from "@/lib/demo";

export const metadata = { title: "Clients and dogs" };

const tone = { Active: "mint", Trial: "amber", Paused: "muted" } as const satisfies Record<ClientStatus, string>;
const label = "text-xs font-semibold uppercase tracking-wide text-muted";

export default function ClientsPage() {
  const dogCount = clients.reduce((n, c) => n + c.dogs.length, 0);
  return (
    <div className="space-y-6">
      <PageHeader eyebrow={`${clients.length} clients · ${dogCount} dogs`} title="Clients and dogs">
        <Button variant="outline">Import from spreadsheet</Button>
        <Button>+ Add client</Button>
      </PageHeader>

      <div className="flex flex-wrap gap-5">
        <section className="min-w-0 flex-[2_1_600px] space-y-3.5">
          <label className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-3">
            <Search className="size-4 text-muted" aria-hidden />
            <span className="sr-only">Search</span>
            <input placeholder="Search clients, dogs or suburbs" className="flex-1 bg-transparent outline-none placeholder:text-muted" />
          </label>
          <Card className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr className="[&>th]:px-4 [&>th]:py-3.5 [&>th]:font-semibold">
                  <th scope="col">Client</th><th scope="col">Dogs</th><th scope="col">Suburb</th>
                  <th scope="col">Next walk</th><th scope="col">Service</th><th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr key={c.name} className="border-t border-line hover:bg-surface-2 [&>td]:px-4 [&>td]:py-3.5">
                    <th scope="row" className="px-4 font-semibold">{c.name}</th>
                    <td>
                      <div className="flex flex-wrap gap-1.5">
                        {c.dogs.map((d) => (
                          <span key={d} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 py-1 pl-1 pr-2.5">
                            <Avatar name={d} className="size-5 text-[11px]" />{d}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>{c.suburb}</td><td>{c.next}</td><td>{c.service}</td>
                    <td><Badge tone={tone[c.status]}>{c.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>

        <Card className="min-w-0 flex-[1_1_300px] self-start p-6">
          <div className="flex items-center gap-3.5">
            <Avatar name="Max" className="size-16 rounded-2xl font-display text-3xl" />
            <div>
              <h2 className="text-2xl font-semibold">Max</h2>
              <p className="text-sm text-muted">Labrador · 4 years · James van Wyk</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[["142", "walks"], ["318", "km"], ["9", "week streak"]].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-surface-2 py-2.5"><p className="text-xl font-bold">{v}</p><p className="text-xs text-muted">{l}</p></div>
            ))}
          </div>
          <dl className="mt-5 space-y-4 text-sm">
            <div><dt className={label}>Vet</dt><dd className="mt-1">Parkview Vet</dd></div>
            <div><dt className={label}>Vaccinations</dt><dd className="mt-1 flex flex-wrap gap-1.5"><Badge tone="mint">5-in-1 · valid</Badge><Badge tone="amber">Rabies · 12 days left</Badge></dd></div>
            <div><dt className={label}>Walk notes</dt><dd className="mt-1 leading-relaxed text-muted">Pulls on the lead near cats. Loves the ball. No chicken treats.</dd></div>
            <div><dt className={label}>Doesn&apos;t walk with</dt><dd className="mt-1"><Badge tone="danger">Rocky</Badge></dd></div>
            <div><dt className={label}>Access</dt><dd className="mt-1">Gate code hidden · Key in lockbox</dd></div>
          </dl>
          <Button className="mt-6 w-full">Book a walk for Max</Button>
        </Card>
      </div>
    </div>
  );
}
