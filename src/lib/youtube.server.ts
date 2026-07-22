import type { YouTubeShort } from "./youtube.functions";

export async function getCachedShorts() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data, error } = await supabaseAdmin
    .from("youtube_cache")
    .select("data, channel_id, fetched_at, expires_at")
    .eq("cache_key", "latest_shorts")
    .single();

  if (error) {
    // PGRST116 = no rows found; this is just a cache miss, not an error.
    if (error.code !== "PGRST116") {
      console.error("[youtube.server] Failed to read cache:", error);
    }
    return null;
  }

  return data;
}

export async function saveShortsCache(channelId: string, shorts: YouTubeShort[]) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  const { error } = await supabaseAdmin.from("youtube_cache").upsert(
    {
      cache_key: "latest_shorts",
      channel_id: channelId,
      data: shorts,
      fetched_at: now,
      expires_at: expiresAt,
    },
    { onConflict: "cache_key" },
  );

  if (error) {
    console.error("[youtube.server] Failed to save cache:", error);
  }
}
