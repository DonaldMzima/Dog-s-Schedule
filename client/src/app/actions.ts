"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { gql } from "@/lib/nhost";
import { ownedBy } from "@/lib/schedules";

export type ActionState = { ok: boolean; message: string };

const bookingSchema = z.object({
  service: z.enum(["Group walk", "Solo walk", "Puppy visit"]),
  dogs: z.array(z.string().trim().min(1).max(40)).min(1).max(4),
  date: z.iso.date(),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  repeat: z.boolean(),
});

export async function bookWalk(_prev: ActionState, form: FormData): Promise<ActionState> {
  const user = await getSessionUser();
  const parsed = bookingSchema.safeParse({
    service: form.get("service"),
    dogs: form.getAll("dogs").filter((d) => typeof d === "string" && d.trim()),
    date: form.get("date"),
    time: form.get("time"),
    repeat: form.get("repeat") === "on",
  });
  if (!parsed.success) return { ok: false, message: "Please choose a service, at least one pet, a day and a time." };

  const { dogs, date } = parsed.data;
  // Email comes from the session, never from the form.
  await gql(
    `mutation ($o: schedules_insert_input!) { insert_schedules_one(object: $o) { id } }`,
    { o: { person: "Unassigned", dog: dogs.join(", "), date, email: user.email } },
  );
  revalidatePath("/", "layout");
  return { ok: true, message: "Walk booked. We'll confirm on WhatsApp." };
}

const idSchema = z.uuid();

const walkSchema = z.object({
  person: z.string().trim().min(1).max(60),
  dog: z.string().trim().min(1).max(80),
  date: z.iso.date(),
});

const read = (form: FormData) => walkSchema.safeParse(Object.fromEntries(["person", "dog", "date"].map((k) => [k, form.get(k)])));

/** Adds a walk (no id) or updates one the user owns. */
export async function saveWalk(id: string | null, form: FormData): Promise<ActionState> {
  const user = await getSessionUser();
  const walk = read(form);
  if (!walk.success) return { ok: false, message: "Add a walker, at least one pet and a date." };
  if (id) {
    await gql(
      `mutation ($where: schedules_bool_exp!, $set: schedules_set_input!) { update_schedules(where: $where, _set: $set) { affected_rows } }`,
      { where: ownedBy(user, idSchema.parse(id)), set: walk.data },
    );
  } else {
    await gql(`mutation ($o: schedules_insert_input!) { insert_schedules_one(object: $o) { id } }`, { o: { ...walk.data, email: user.email } });
  }
  revalidatePath("/", "layout");
  return { ok: true, message: id ? "Walk updated." : "Walk added." };
}

export async function sendFeedback(_prev: ActionState, form: FormData): Promise<ActionState> {
  const user = await getSessionUser();
  const message = z.string().trim().min(3).max(2000).safeParse(form.get("message"));
  if (!message.success) return { ok: false, message: "Please write a short message." };
  await gql(`mutation ($o: feedback_insert_input!) { insert_feedback_one(object: $o) { email } }`, { o: { email: user.email, message: message.data } });
  return { ok: true, message: "Thanks! Your feedback was sent." };
}

export async function setWalkDone(id: string, done: boolean): Promise<ActionState> {
  const user = await getSessionUser();
  await gql(
    `mutation ($where: schedules_bool_exp!, $done: Boolean!) { update_schedules(where: $where, _set: { isCompleted: $done }) { affected_rows } }`,
    { where: ownedBy(user, idSchema.parse(id)), done: z.boolean().parse(done) },
  );
  revalidatePath("/", "layout");
  return { ok: true, message: done ? "Walk marked done." : "Walk marked not done." };
}

export async function deleteWalk(id: string): Promise<ActionState> {
  const user = await getSessionUser();
  await gql(
    `mutation ($where: schedules_bool_exp!) { delete_schedules(where: $where) { affected_rows } }`,
    { where: ownedBy(user, idSchema.parse(id)) },
  );
  revalidatePath("/", "layout");
  return { ok: true, message: "Walk deleted." };
}
