import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";
const CHANNEL_HANDLE = "GeoNexus360";

export const latestShortsQueryOptions = () =>
  queryOptions({
    queryKey: ["youtube", "latest-shorts"],
    queryFn: () => getLatestShorts(),
    staleTime: 15 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

export type YouTubeShort = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  duration: string;
  url: string;
};

export const getLatestShorts = createServerFn({ method: "GET" }).handler(async () => {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    console.error("[youtube.functions] YOUTUBE_API_KEY is not configured");
    return { shorts: [] as YouTubeShort[], fetchedAt: null };
  }

  const { getCachedShorts, saveShortsCache } = await import("@/lib/youtube.server");

  const cached = await getCachedShorts();
  const now = Date.now();

  if (cached && new Date(cached.expires_at).getTime() > now) {
    return {
      shorts: (cached.data ?? []) as YouTubeShort[],
      fetchedAt: cached.fetched_at,
    };
  }

  try {
    let channelId = cached?.channel_id;

    if (!channelId) {
      const resolveUrl = `${YOUTUBE_API_BASE}/channels?part=contentDetails&forHandle=${CHANNEL_HANDLE}&maxResults=1&key=${apiKey}`;
      const resolveRes = await fetch(resolveUrl);
      if (!resolveRes.ok) throw new Error(`Channel resolve failed: ${resolveRes.status}`);
      const resolveData = await resolveRes.json();
      const channel = resolveData.items?.[0];
      if (!channel?.id) throw new Error("Channel not found for handle @GeoNexus360");
      channelId = channel.id as string;
    }

    // Search the channel for short-form videos (YouTube's "short" filter returns < 4 min videos).
    const searchUrl = `${YOUTUBE_API_BASE}/search?part=snippet&channelId=${channelId}&order=date&type=video&videoDuration=short&maxResults=50&key=${apiKey}`;
    const searchRes = await fetch(searchUrl);
    if (!searchRes.ok) throw new Error(`Search failed: ${searchRes.status}`);
    const searchData = await searchRes.json();
    const items = (searchData.items ?? []) as Array<{
      id?: { videoId?: string };
    }>;

    if (items.length === 0) throw new Error("No short-form videos found in channel");

    const videoIds = items
      .map((item) => item.id?.videoId)
      .filter((id): id is string => typeof id === "string")
      .join(",");

    const detailsUrl = `${YOUTUBE_API_BASE}/videos?part=snippet,contentDetails&id=${videoIds}&key=${apiKey}`;
    const detailsRes = await fetch(detailsUrl);
    if (!detailsRes.ok) throw new Error(`Video details failed: ${detailsRes.status}`);
    const detailsData = await detailsRes.json();

    const parsedShorts: YouTubeShort[] = ((detailsData.items ?? []) as Array<{
      id: string;
      snippet?: {
        title?: string;
        description?: string;
        publishedAt?: string;
        thumbnails?: Record<string, { url: string }>;
      };
      contentDetails?: { duration?: string };
    }>)
      .filter((video) => parseDuration(video.contentDetails?.duration ?? "") <= 60)
      .map((video) => {
        const thumbs = video.snippet?.thumbnails ?? {};
        const thumb =
          thumbs.maxres ?? thumbs.standard ?? thumbs.high ?? thumbs.medium ?? thumbs.default;
        return {
          id: video.id,
          title: video.snippet?.title ?? "",
          description: video.snippet?.description ?? "",
          thumbnail: thumb?.url ?? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
          publishedAt: video.snippet?.publishedAt ?? "",
          duration: video.contentDetails?.duration ?? "",
          url: `https://youtube.com/shorts/${video.id}`,
        };
      });

    if (parsedShorts.length === 0) throw new Error("No videos matched Shorts duration filter");

    await saveShortsCache(channelId, parsedShorts);

    return {
      shorts: parsedShorts,
      fetchedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("[youtube.functions] YouTube API error:", error);

    if (cached) {
      return {
        shorts: (cached.data ?? []) as YouTubeShort[],
        fetchedAt: cached.fetched_at,
      };
    }

    return { shorts: [] as YouTubeShort[], fetchedAt: null };
  }
});

function parseDuration(isoDuration: string): number {
  if (!isoDuration) return 0;
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);
  return hours * 3600 + minutes * 60 + seconds;
}

export function formatDuration(isoDuration: string): string {
  const totalSeconds = parseDuration(isoDuration);
  if (totalSeconds === 0) return "Short";
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function formatDate(isoDate: string): string {
  if (!isoDate) return "";
  try {
    return new Date(isoDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return isoDate;
  }
}
