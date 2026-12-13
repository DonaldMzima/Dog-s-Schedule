import "server-only";
import { gql } from "./nhost";
import { getSessionUser } from "./auth";

export type Schedule = { id: string; person: string; dog: string; date: string; isCompleted: boolean };

const FIELDS = "id person dog date isCompleted";

/** Owners see every walk; everyone else only sees walks booked with their own email. */
export async function listSchedules(from: string, to: string) {
  const user = await getSessionUser();
  const where = { date: { _gte: from, _lte: to }, ...(user.role === "owner" ? {} : { email: { _eq: user.email } }) };
  const data = await gql<{ schedules: Schedule[] }>(
    `query ($where: schedules_bool_exp!) { schedules(where: $where, order_by: { date: asc }) { ${FIELDS} } }`,
    { where },
  );
  return data.schedules;
}

/** The WHERE clause every write uses, so a client can only touch their own rows. */
export function ownedBy(user: Awaited<ReturnType<typeof getSessionUser>>, id: string) {
  return { id: { _eq: id }, ...(user.role === "owner" ? {} : { email: { _eq: user.email } }) };
}
