"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { WalkMap } from "@/components/walk-map";
import { cn } from "@/lib/utils";

const moods = ["Calm", "Happy", "Zoomies"] as const;
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function LiveWalk({ dog }: { dog: string }) {
  const [seconds, setSeconds] = useState(0);
  const [log, setLog] = useState({ Pee: 0, Poop: 0, Photos: 0 });
  const [mood, setMood] = useState<(typeof moods)[number]>("Happy");
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (ended) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ended]);

  return (
    <div>
      <WalkMap className="h-[360px]" live={!ended} />
      <div className="relative -mt-7 space-y-4 rounded-t-3xl bg-bg p-5">
        <div className="mx-auto h-1 w-10 rounded bg-line" />
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-muted">Walking {dog}</p>
            <p className="font-display text-5xl font-bold tabular-nums" aria-live="off">{fmt(seconds)}</p>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl font-bold">{(seconds * 0.0014).toFixed(1)} km</p>
            <p className="text-sm text-muted">{ended ? "Walk saved" : "GPS on"}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {(Object.keys(log) as (keyof typeof log)[]).map((k) => (
            <Button key={k} variant="outline" className="h-auto flex-col py-3" disabled={ended}
              onClick={() => setLog((l) => ({ ...l, [k]: l[k] + 1 }))}>
              <span className="font-display text-xl font-bold text-amber-ink">{log[k]}</span>{k}
            </Button>
          ))}
        </div>

        <fieldset>
          <legend className="text-sm text-muted">Mood</legend>
          <div className="mt-2 flex gap-2">
            {moods.map((m) => (
              <Button key={m} variant="outline" size="sm" aria-pressed={mood === m} onClick={() => setMood(m)}
                className={cn("flex-1", mood === m && "border-amber bg-amber/15 text-amber-ink")}>{m}</Button>
            ))}
          </div>
        </fieldset>

        <div className="flex gap-2.5">
          <Button variant="danger" size="lg" aria-label="Emergency: call for help" asChild><a href="tel:10177">SOS</a></Button>
          <Button variant="mint" size="lg" className="flex-1" disabled={ended} onClick={() => setEnded(true)}>
            {ended ? "Report sent" : "End walk and send report"}
          </Button>
        </div>
      </div>
    </div>
  );
}
