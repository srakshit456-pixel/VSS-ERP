import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client with the secret key. It bypasses security rules, so it is
 * only used on the server, and only after checking the caller is a director.
 */
export function createAdminClient() {
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!key) {
    throw new Error("SUPABASE_SECRET_KEY is not set");
  }
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
