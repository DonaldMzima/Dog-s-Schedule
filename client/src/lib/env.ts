import "server-only";
import { z } from "zod";

// Server-only secrets. Never prefix these with NEXT_PUBLIC_.
const schema = z.object({
  NHOST_GRAPHQL_URL: z.url(),
  NHOST_ADMIN_SECRET: z.string().min(16),
});

let cached: z.infer<typeof schema> | undefined;

export function serverEnv() {
  cached ??= schema.parse(process.env);
  return cached;
}
