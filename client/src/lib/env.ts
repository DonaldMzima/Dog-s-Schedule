import "server-only";
import { z } from "zod";

// Works with the existing Vercel variables (NEXT_PUBLIC_NHOST_SUBDOMAIN / _REGION).
// NHOST_ADMIN_SECRET is optional; when set, requests run as admin on the server only.
const schema = z.object({
  NEXT_PUBLIC_NHOST_SUBDOMAIN: z.string().trim().min(1).optional(),
  NEXT_PUBLIC_NHOST_REGION: z.string().trim().min(1).optional(),
  NHOST_GRAPHQL_URL: z.url().optional(),
  NHOST_ADMIN_SECRET: z.string().min(16).optional(),
});

let cached: { graphqlUrl: string; adminSecret?: string } | undefined;

export function serverEnv() {
  if (cached) return cached;
  const env = schema.parse(process.env);
  const { NEXT_PUBLIC_NHOST_SUBDOMAIN: sub, NEXT_PUBLIC_NHOST_REGION: region } = env;
  const graphqlUrl = env.NHOST_GRAPHQL_URL ?? (sub && region ? `https://${sub}.graphql.${region}.nhost.run/v1` : undefined);
  if (!graphqlUrl) throw new Error("Set NEXT_PUBLIC_NHOST_SUBDOMAIN and NEXT_PUBLIC_NHOST_REGION");
  cached = { graphqlUrl, adminSecret: env.NHOST_ADMIN_SECRET };
  return cached;
}
