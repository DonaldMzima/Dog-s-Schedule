import { addDays, formatDate, getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";
import { dogsOf } from "@/lib/stats";
import { BookingForm } from "./booking-form";

export const metadata = { title: "Book a walk" };

export default async function BookPage() {
  const today = await getToday();
  const past = await listSchedules(addDays(today, -365), addDays(today, 90));
  const dogs = [...new Set(past.flatMap(dogsOf))];
  const days = Array.from({ length: 7 }, (_, i) => {
    const iso = addDays(today, i + 1);
    return { iso, day: formatDate(iso, { weekday: "short" }), num: formatDate(iso, { day: "numeric" }) };
  });

  return (
    <div className="space-y-4 p-5">
      <h1 className="text-3xl font-bold">Book a walk</h1>
      <BookingForm dogs={dogs} days={days} />
    </div>
  );
}
