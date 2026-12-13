import "server-only";
import { serverEnv } from "./env";

type GqlResponse<T> = { data?: T; errors?: { message: string }[] };

/** Server-side GraphQL call to Nhost. The admin secret never reaches the browser. */
export async function gql<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const { NHOST_GRAPHQL_URL, NHOST_ADMIN_SECRET } = serverEnv();
  const res = await fetch(NHOST_GRAPHQL_URL, {
    method: "POST",
    headers: { "content-type": "application/json", "x-hasura-admin-secret": NHOST_ADMIN_SECRET },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });
  const json = (await res.json()) as GqlResponse<T>;
  if (!res.ok || json.errors?.length || !json.data) {
    // Log details on the server only; show users a generic message.
    console.error("Nhost error", res.status, json.errors);
    throw new Error("Data request failed");
  }
  return json.data;
}
