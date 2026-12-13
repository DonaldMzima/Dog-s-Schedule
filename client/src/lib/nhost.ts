import "server-only";
import { serverEnv } from "./env";

type GqlResponse<T> = { data?: T; errors?: { message: string }[] };

/** Server-side GraphQL call to Nhost. Runs only on the server, so any secret stays out of the browser. */
export async function gql<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const { graphqlUrl, adminSecret } = serverEnv();
  const res = await fetch(graphqlUrl, {
    method: "POST",
    headers: { "content-type": "application/json", ...(adminSecret && { "x-hasura-admin-secret": adminSecret }) },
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
