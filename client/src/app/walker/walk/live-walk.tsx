"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { setWalkDone } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { RealMap } from "@/components/real-map";
import { cn } from "@/lib/utils";

const moods = ["Calm", "Happy", "Zoomies"] as const;
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/** Distance in km between two GPS points (haversine). */
function km(a: GeolocationCoordinates, b: GeolocationCoordinates) {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.latitude - a.latitude) / 2) ** 2 +
    Math.cos(r(a.latitude)) * Math.cos(r(b.latitude)) * Math.sin(r(b.longitude - a.longitude) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export function LiveWalk({ id, dog, done }: { id: string; dog: string; done: boolean }) {
  const [seconds, setSeconds] = useState(0);
  const [distance, setDistance] = useState(0);
  const [gps, setGps] = useState<"waiting" | "on" | "off">("waiting");
  const [log, setLog] = useState({ Pee: 0, Poop: 0 });
  const [mood, setMood] = useState<(typeof moods)[number]>("Happy");
  const [ended, setEnded] = useState(done);
  const [saving, startSaving] = useTransition();
  const [route, setRoute] = useState<[number, number][]>([]);
  const lastPoint = useRef<GeolocationCoordinates | null>(null);

  useEffect(() => {
    if (ended) return;
    const tick = setInterval(() => setSeconds((s) => s + 1), 1000);
    const watch = navigator.geolocation?.watchPosition(
      ({ coords }) => {
        setGps("on");
        if (coords.accuracy > 50) return;
        if (lastPoint.current) setDistance((d) => d + km(lastPoint.current!, coords));
        lastPoint.current = coords;
        setRoute((r) => [...r, [coords.longitude, coords.latitude]]);
      },
      () => setGps("off"),
      { enableHighAccuracy: true },
    );
    return () => {
      clearInterval(tick);
      if (watch !== undefined) navigator.geolocation.clearWatch(watch);
    };
  }, [ended]);

  const end = () => startSaving(async () => { await setWalkDone(id, true); setEnded(true); });

  return (
    <div>
      <RealMap className="h-[340px]" route={route} marker={route.at(-1)} follow={!ended} zoom={16} label="Live map of this walk" />
      <div className="relative -mt-7 space-y-4 rounded-t-3xl bg-bg p-5">
        <div className="mx-auto h-1 w-10 rounded bg-line" />
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-muted">Walking {dog}</p>
            <p className="font-display text-5xl font-bold tabular-nums">{fmt(seconds)}</p>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl font-bold">{distance.toFixed(2)} km</p>
            <p className="text-sm text-muted">{ended ? "Walk saved" : gps === "on" ? "GPS on" : gps === "off" ? "GPS off · allow location" : "Finding GPS..."}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {(Object.keys(log) as (keyof typeof log)[]).map((k) => (
            <Button key={k} variant="outline" className="h-auto flex-col py-3" disabled={ended} onClick={() => setLog((l) => ({ ...l, [k]: l[k] + 1 }))}>
              <span className="font-display text-xl font-bold text-brand-ink">{log[k]}</span>{k}
            </Button>
          ))}
        </div>

        <fieldset>
          <legend className="text-sm text-muted">Mood</legend>
          <div className="mt-2 flex gap-2">
            {moods.map((m) => (
              <Button key={m} variant="outline" size="sm" aria-pressed={mood === m} onClick={() => setMood(m)}
                className={cn("flex-1", mood === m && "border-brand bg-brand/15 text-brand-ink")}>{m}</Button>
            ))}
          </div>
        </fieldset>

        <div className="flex gap-2.5">
          <Button variant="danger" size="lg" aria-label="Emergency: call for help" asChild><a href="tel:10177">SOS</a></Button>
          <Button variant="fresh" size="lg" className="flex-1" disabled={ended || saving} onClick={end}>
            {ended ? "Walk marked done" : saving ? "Saving..." : "End walk and mark done"}
          </Button>
        </div>
      </div>
    </div>
  );
}
