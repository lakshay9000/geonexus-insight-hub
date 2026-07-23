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

    // Resolve channel + uploads playlist id (cached channel_id may be either).
    // We always need the uploads playlist, so fetch contentDetails.
    const resolveUrl = channelId
      ? `${YOUTUBE_API_BASE}/channels?part=contentDetails&id=${channelId}&key=${apiKey}`
      : `${YOUTUBE_API_BASE}/channels?part=contentDetails&forHandle=${CHANNEL_HANDLE}&maxResults=1&key=${apiKey}`;
    const resolveRes = await fetch(resolveUrl);
    if (!resolveRes.ok) throw new Error(`Channel resolve failed: ${resolveRes.status}`);
    const resolveData = await resolveRes.json();
    const channel = resolveData.items?.[0];
    if (!channel?.id) throw new Error("Channel not found for handle @GeoNexus360");
    channelId = channel.id as string;
    const uploadsPlaylistId: string | undefined =
      channel.contentDetails?.relatedPlaylists?.uploads;
    if (!uploadsPlaylistId) throw new Error("Uploads playlist not found for channel");

    // Paginate the uploads playlist to collect ALL video ids.
    const allVideoIds: string[] = [];
    let pageToken: string | undefined = undefined;
    let safety = 0;
    do {
      const url = `${YOUTUBE_API_BASE}/playlistItems?part=contentDetails&playlistId=${uploadsPlaylistId}&maxResults=50${pageToken ? `&pageToken=${pageToken}` : ""}&key=${apiKey}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`playlistItems failed: ${res.status}`);
      const json = (await res.json()) as {
        items?: Array<{ contentDetails?: { videoId?: string } }>;
        nextPageToken?: string;
      };
      for (const item of json.items ?? []) {
        const vid = item.contentDetails?.videoId;
        if (typeof vid === "string") allVideoIds.push(vid);
      }
      pageToken = json.nextPageToken;
      safety++;
    } while (pageToken && safety < 40);

    // Dedupe ids.
    const uniqueIds = Array.from(new Set(allVideoIds));
    if (uniqueIds.length === 0) throw new Error("No uploads found in channel");

    // Fetch details in batches of 50.
    const detailItems: Array<{
      id: string;
      snippet?: {
        title?: string;
        description?: string;
        publishedAt?: string;
        thumbnails?: Record<string, { url: string }>;
      };
      contentDetails?: { duration?: string };
    }> = [];
    for (let i = 0; i < uniqueIds.length; i += 50) {
      const batch = uniqueIds.slice(i, i + 50).join(",");
      const detailsUrl = `${YOUTUBE_API_BASE}/videos?part=snippet,contentDetails&id=${batch}&key=${apiKey}`;
      const detailsRes = await fetch(detailsUrl);
      if (!detailsRes.ok) throw new Error(`Video details failed: ${detailsRes.status}`);
      const detailsData = await detailsRes.json();
      detailItems.push(...(detailsData.items ?? []));
    }

    const seen = new Set<string>();
    const parsedShorts: YouTubeShort[] = detailItems
      // YouTube Shorts are up to 3 minutes (180s) as of the 2024 spec update.
      .filter((video) => {
        const d = parseDuration(video.contentDetails?.duration ?? "");
        return d > 0 && d <= 180;
      })
      .filter((video) => {
        if (seen.has(video.id)) return false;
        seen.add(video.id);
        return true;
      })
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
      })
      .sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));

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
