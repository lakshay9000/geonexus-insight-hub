import type { SubstackPost } from "./substack.functions";

const CACHE_KEY = "geonexus360_posts";

export async function getCachedPosts() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data, error } = await supabaseAdmin
    .from("substack_cache")
    .select("data, fetched_at, expires_at")
    .eq("cache_key", CACHE_KEY)
    .single();

  if (error) {
    // PGRST116 = no rows found: a plain cache miss.
    if (error.code !== "PGRST116") {
      console.error("[substack.server] Failed to read cache:", error);
    }
    return null;
  }

  return data;
}

export async function savePostsCache(posts: SubstackPost[]) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  const { error } = await supabaseAdmin.from("substack_cache").upsert(
    {
      cache_key: CACHE_KEY,
      data: posts as unknown as never,
      fetched_at: now,
      expires_at: expiresAt,
    },
    { onConflict: "cache_key" },
  );

  if (error) {
    console.error("[substack.server] Failed to save cache:", error);
  }
}
