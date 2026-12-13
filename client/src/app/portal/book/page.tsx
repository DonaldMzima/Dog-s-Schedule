import { io } from "next/cache";
import { BookingForm } from "./booking-form";

/** The next 7 days, starting tomorrow. */
function nextSevenDays() {
  const fmt = new Intl.DateTimeFormat("en-ZA", { weekday: "short" });
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() + (i + 1) * 864e5);
    return { iso: d.toISOString().slice(0, 10), day: fmt.format(d), num: String(d.getUTCDate()) };
  });
}

export const metadata = { title: "Book a walk" };

export default async function BookPage() {
  await io(); // dates depend on today, so render per request
  const days = nextSevenDays();

  return (
    <div className="space-y-4 p-5">
      <h1 className="text-3xl font-bold">Book a walk</h1>
      {/* Dogs come from the client's profile once the dogs table exists. */}
      <BookingForm dogs={["Max", "Bella"]} days={days} />
    </div>
  );
}
