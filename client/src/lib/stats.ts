import type { Schedule } from "./schedules";

/** "Max, Bella" -> ["Max", "Bella"] */
export const dogsOf = (w: Schedule) => w.dog.split(/,|&| and /i).map((d) => d.trim()).filter(Boolean);

export function groupBy<T>(items: T[], key: (item: T) => string) {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    map.set(k, [...(map.get(k) ?? []), item]);
  }
  return map;
}

export const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);

export type DogSummary = {
  name: string;
  walkers: string[];
  total: number;
  done: number;
  last?: string;
  next?: string;
  walks: Schedule[];
};

/** One row per dog, built from every walk the dog appears in. */
export function summariseDogs(walks: Schedule[], today: string): DogSummary[] {
  const byDog = new Map<string, Schedule[]>();
  for (const w of walks) for (const d of dogsOf(w)) byDog.set(d, [...(byDog.get(d) ?? []), w]);

  return [...byDog].map(([name, list]) => {
    const past = list.filter((w) => w.date <= today).map((w) => w.date).sort();
    const future = list.filter((w) => w.date >= today && !w.isCompleted).map((w) => w.date).sort();
    return {
      name,
      walkers: [...new Set(list.map((w) => w.person))],
      total: list.length,
      done: list.filter((w) => w.isCompleted).length,
      last: past.at(-1),
      next: future[0],
      walks: list.toSorted((a, b) => b.date.localeCompare(a.date)),
    };
  }).sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
}
