// Sample data for screens whose tables don't exist in Nhost yet.
// Replace each export with a query in lib/ once the R1 tables are migrated.

export type WalkStatus = "Done" | "Live" | "Up next";
export type LaneWalk = { time: string; dogs: string; service: string; status: WalkStatus };

export const lanes: { walker: string; area: string; walks: LaneWalk[] }[] = [
  { walker: "Thandi", area: "Parkhurst", walks: [
    { time: "08:00", dogs: "Max, Bella", service: "Group walk · 60 min", status: "Done" },
    { time: "10:00", dogs: "Rocky", service: "Solo walk · 30 min", status: "Live" },
    { time: "12:30", dogs: "Luna, Simba, Coco", service: "Group walk · 60 min", status: "Up next" },
  ] },
  { walker: "Sipho", area: "Melville", walks: [
    { time: "07:30", dogs: "Duke", service: "Solo walk · 45 min", status: "Done" },
    { time: "09:45", dogs: "Milo, Zara", service: "Group walk · 60 min", status: "Live" },
    { time: "14:00", dogs: "Nala", service: "Puppy visit · 20 min", status: "Up next" },
  ] },
  { walker: "Lerato", area: "Greenside", walks: [
    { time: "08:15", dogs: "Bruno, Kiki", service: "Group walk · 60 min", status: "Done" },
    { time: "10:30", dogs: "Oscar", service: "Solo walk · 30 min", status: "Live" },
  ] },
];

export const alerts = [
  { tone: "amber" as const, text: "Naledi asked for a walk for Coco on Monday at 09:00." },
  { tone: "amber" as const, text: "Max and Rocky can't share a walk. Thursday's 12:30 group has both." },
  { tone: "muted" as const, text: "Bella's rabies vaccination expires in 12 days." },
];

export type ClientStatus = "Active" | "Trial" | "Paused";
export const clients: { name: string; dogs: string[]; suburb: string; next: string; service: string; status: ClientStatus }[] = [
  { name: "Naledi Khumalo", dogs: ["Coco"], suburb: "Parkhurst", next: "Mon 09:00", service: "Group walk", status: "Active" },
  { name: "James van Wyk", dogs: ["Max", "Bella"], suburb: "Parkhurst", next: "Today 12:30", service: "Group walk", status: "Active" },
  { name: "Ayesha Patel", dogs: ["Rocky"], suburb: "Parktown North", next: "Tue 10:00", service: "Solo walk", status: "Active" },
  { name: "Kabelo Mokoena", dogs: ["Duke"], suburb: "Melville", next: "Tue 07:30", service: "Solo walk", status: "Active" },
  { name: "Megan Steyn", dogs: ["Milo", "Zara"], suburb: "Melville", next: "Wed 11:00", service: "Group walk", status: "Active" },
  { name: "Thabo Ndlovu", dogs: ["Nala"], suburb: "Melville", next: "Tue 13:00", service: "Puppy visit", status: "Trial" },
  { name: "Priya Naidoo", dogs: ["Bruno", "Kiki"], suburb: "Greenside", next: "Tue 09:00", service: "Group walk", status: "Active" },
  { name: "Liam Botha", dogs: ["Oscar"], suburb: "Greenside", next: "None booked", service: "Solo walk", status: "Paused" },
];

export const weeklyWalks = [64, 70, 68, 75, 82, 79, 88, 94, 97, 104].map((walks, i) => ({ week: `W${41 + i}`, walks }));

export const services = [
  { name: "Group walk", share: 58 },
  { name: "Solo walk", share: 31 },
  { name: "Puppy visit", share: 11 },
];

export const walkers = [
  { name: "Thandi", walks: 42, onTime: "98%" },
  { name: "Sipho", walks: 35, onTime: "100%" },
  { name: "Lerato", walks: 27, onTime: "96%" },
];

export const walkerDay = {
  next: { time: "10:00", dog: "Rocky", service: "Solo walk · 30 min", address: "14 Jan Smuts Ave, Parktown North", tags: ["Lead on the hook", "Not with Max"] },
  rest: [
    { time: "08:00", dogs: "Max, Bella", where: "Group walk · Parkhurst", done: true },
    { time: "09:00", dogs: "Luna", where: "Drop-in · Parkhurst", done: true },
    { time: "12:30", dogs: "Luna, Simba, Coco", where: "Group walk · Parkhurst", done: false },
    { time: "15:00", dogs: "Duke", where: "Solo walk · Melville", done: false },
  ],
};

export const report = {
  dog: "Max", window: "Today · 08:00 to 09:00", km: 3.1, minutes: 58, pees: 2, poops: 1, mood: "Zoomies",
  note: "Max chased the ball at Zoo Lake and said hi to every dog. Drank lots of water.", walker: "Thandi",
};
