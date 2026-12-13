"use client";

import { toast } from "sonner";
import { useActionState, useState } from "react";
import { bookWalk, type ActionState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const services = [
  { name: "Group walk", detail: "60 min · up to 4 pets" },
  { name: "Solo walk", detail: "30 or 45 min" },
];
const times = ["07:00", "08:00", "10:00", "12:30", "14:00", "16:00"];
const full = new Set(["07:00", "14:00"]);

const chip = "cursor-pointer rounded-2xl border border-line bg-surface transition-colors has-[:checked]:border-brand has-[:checked]:bg-brand/10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand";

export function BookingForm({ dogs, days }: { dogs: string[]; days: { iso: string; day: string; num: string }[] }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(async (prev, form) => {
    const res = await bookWalk(prev, form);
    (res.ok ? toast.success : toast.error)(res.message);
    return res;
  }, { ok: false, message: "" });
  const [service, setService] = useState(services[0].name);

  return (
    <form action={action} className="space-y-4">
      <fieldset>
        <legend className="text-sm text-muted">Service</legend>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          {services.map((s) => (
            <label key={s.name} className={cn(chip, "p-3.5")}>
              <input type="radio" name="service" value={s.name} checked={service === s.name} onChange={() => setService(s.name)} className="sr-only" />
              <span className="block font-semibold">{s.name}</span>
              <span className="text-sm text-muted">{s.detail}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm text-muted">Pets</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {dogs.map((d, i) => (
            <label key={d} className={cn(chip, "flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 font-semibold")}>
              <input type="checkbox" name="dogs" value={d} defaultChecked={i === 0} className="sr-only" />
              <span className="grid size-6 place-items-center rounded-full bg-brand text-xs text-on-brand">{d[0]}</span>{d}
            </label>
          ))}
          <input name="dogs" placeholder={dogs.length ? "Another pet" : "Your pet's name"} maxLength={40}
            className="min-w-0 flex-1 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm outline-none focus:border-brand" />
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm text-muted">Day</legend>
        <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
          {days.map((d, i) => (
            <label key={d.iso} className={cn(chip, "w-14 shrink-0 py-2.5 text-center text-xs has-[:checked]:bg-brand has-[:checked]:text-on-brand")}>
              <input type="radio" name="date" value={d.iso} defaultChecked={i === 0} className="sr-only" />
              {d.day}<span className="block font-display text-lg font-bold">{d.num}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm text-muted">Time</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {times.map((t) => (
            <label key={t} className={cn(chip, "rounded-xl py-3 text-center font-semibold has-[:checked]:border-fresh has-[:checked]:bg-fresh/10 has-[:checked]:text-fresh", full.has(t) && "pointer-events-none text-muted line-through opacity-50")}>
              <input type="radio" name="time" value={t} disabled={full.has(t)} defaultChecked={t === "08:00"} className="sr-only" />{t}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex items-center justify-between rounded-2xl border border-line bg-surface px-3.5 py-3 text-sm">
        Repeat every week
        <input type="checkbox" name="repeat" defaultChecked className="size-5 accent-brand" />
      </label>

      <Button size="lg" className="w-full" disabled={pending}>{pending ? "Booking..." : "Book walk"}</Button>
      {state.message && (
        <p role="status" className={cn("text-center text-sm", state.ok ? "text-fresh" : "text-danger")}>{state.message}</p>
      )}
    </form>
  );
}
