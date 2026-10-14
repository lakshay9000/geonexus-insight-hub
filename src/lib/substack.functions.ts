import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";

// Verified public feed endpoint for the GeoNexus360 Substack publication.
// (https://substack.com/@geonexus360 -> https://geonexus360.substack.com)
export const SUBSTACK_URL = "https://substack.com/@geonexus360";
const SUBSTACK_FEED_URL = "https://geonexus360.substack.com/feed";

export type SubstackPost = {
  id: string;
  title: string;
  url: string;
  excerpt: string;
  image: string | null;
  category: string | null;
  publishedAt: string;
};

export const analysisQueryOptions = () =>
  queryOptions({
    queryKey: ["substack", "posts"],
    queryFn: () => getSubstackPosts(),
    staleTime: 15 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

export const getSubstackPosts = createServerFn({ method: "GET" }).handler(async () => {
  const { getCachedPosts, savePostsCache } = await import("@/lib/substack.server");
  const { normalizePosts, parseSubstackFeed, mergePosts } = await import("@/lib/substack-parse");

  const cached = await getCachedPosts();
  const cachedPosts = normalizePosts((cached?.data ?? []) as SubstackPost[]);

  if (cached && new Date(cached.expires_at).getTime() > Date.now()) {
    return { posts: cachedPosts, fetchedAt: cached.fetched_at };
  }

  try {
    const res = await fetch(SUBSTACK_FEED_URL, {
      headers: { accept: "application/rss+xml, application/xml, text/xml" },
    });
    if (!res.ok) throw new Error(`Substack feed failed: ${res.status}`);
    const xml = await res.text();

    const fresh = parseSubstackFeed(xml);
    if (fresh.length === 0) throw new Error("Substack feed contained no items");

    // Merge with the cached archive so older posts that rotate out of the
    // feed window are preserved, de-duplicated by canonical URL.
    const merged = mergePosts(fresh, cachedPosts);

    await savePostsCache(merged);

    return { posts: merged, fetchedAt: new Date().toISOString() };
  } catch (error) {
    console.error("[substack.functions] Feed error:", error);
    return { posts: cachedPosts, fetchedAt: cached?.fetched_at ?? null };
  }
});

export function formatPostDate(isoDate: string): string {
  if (!isoDate) return "";
  try {
    return new Date(isoDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return isoDate;
  }
}
