import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
export async function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase env vars missing: see .env.example");
  const store = await cookies();
  return createServerClient(url, key, { cookies: {
    getAll: () => store.getAll(),
    setAll: (list) => {
      try { list.forEach(({ name, value, options }) => store.set(name, value, options)); }
      catch { /* Server Components cannot write cookies; middleware will in Phase 2. */ }
    },
  } });
}
