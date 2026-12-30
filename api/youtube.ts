type Video = { id: string; title: string; thumbnail: string; url: string; publishedAt: string };
type VercelRequest = { method?: string };
type VercelResponse = { status(code: number): VercelResponse; setHeader(name: string, value: string): VercelResponse; json(data: unknown): void };

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) { res.status(200).json({ videos: [], configured: false }); return; }
  try {
    const channelRes = await fetch("https://www.googleapis.com/youtube/v3/channels?part=contentDetails&forHandle=GeoNexus360&key=" + key);
    if (!channelRes.ok) throw new Error("Channel lookup failed");
    const channel = (await channelRes.json()).items?.[0];
    const playlist = channel?.contentDetails?.relatedPlaylists?.uploads;
    if (!playlist) throw new Error("Uploads playlist missing");
    const listRes = await fetch("https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=" + playlist + "&maxResults=12&key=" + key);
    if (!listRes.ok) throw new Error("Video lookup failed");
    const data = await listRes.json();
    const videos: Video[] = (data.items || []).map((item: any) => {
      const id = item.snippet?.resourceId?.videoId;
      const thumbs = item.snippet?.thumbnails || {};
      return { id, title: item.snippet?.title || "Untitled video", thumbnail: (thumbs.maxres || thumbs.high || thumbs.medium || thumbs.default)?.url || "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", url: "https://www.youtube.com/watch?v=" + id, publishedAt: item.snippet?.publishedAt || "" };
    }).filter((video: Video) => video.id);
    res.status(200).json({ videos, configured: true });
  } catch {
    res.status(502).json({ videos: [], configured: true, error: "Unable to load YouTube uploads" });
  }
}
