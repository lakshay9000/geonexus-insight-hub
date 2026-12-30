type InstagramPost = { id: string; caption: string; mediaType: string; mediaUrl: string | null; thumbnail: string | null; url: string; publishedAt: string };
type VercelRequest = { method?: string };
type VercelResponse = { status(code: number): VercelResponse; setHeader(name: string, value: string): VercelResponse; json(data: unknown): void };

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) { res.status(200).json({ posts: [], configured: false }); return; }
  const version = process.env.INSTAGRAM_API_VERSION || "v23.0";
  try {
    const url = new URL(`https://graph.instagram.com/${version}/me/media`);
    url.searchParams.set("fields", "id,caption,media_type,media_url,permalink,thumbnail_url,timestamp");
    url.searchParams.set("limit", "8");
    url.searchParams.set("access_token", token);
    const response = await fetch(url, { signal: AbortSignal.timeout(9000) });
    if (!response.ok) throw new Error("Instagram API request failed");
    const data = await response.json();
    const posts: InstagramPost[] = (data.data || []).map((item: any) => ({
      id: item.id,
      caption: item.caption || "",
      mediaType: item.media_type || "IMAGE",
      mediaUrl: item.media_url || null,
      thumbnail: item.thumbnail_url || null,
      url: item.permalink || "https://www.instagram.com/geonexus360/",
      publishedAt: item.timestamp || "",
    })).filter((post: InstagramPost) => post.id && post.url);
    res.status(200).json({ posts, configured: true });
  } catch {
    res.status(502).json({ posts: [], configured: true, error: "Unable to load Instagram posts. Check the access token and permissions." });
  }
}
