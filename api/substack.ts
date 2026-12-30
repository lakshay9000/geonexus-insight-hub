type Post = { id: string; title: string; url: string; excerpt: string; image: string | null; date: string };

function decode(value: string) {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
}
function tag(xml: string, name: string) {
  const match = xml.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i"));
  return match ? decode(match[1]) : "";
}
export default async function handler(_req: Request) {
  const feedUrl = process.env.SUBSTACK_FEED_URL || "https://geonexus360.substack.com/feed";
  try {
    const response = await fetch(feedUrl, { headers: { accept: "application/rss+xml, application/xml, text/xml" }, signal: AbortSignal.timeout(9000) });
    if (!response.ok) return Response.json({ posts: [], error: "Substack feed unavailable" }, { status: 502 });
    const xml = await response.text();
    const items = [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].map((m) => m[1]).slice(0, 6);
    const posts: Post[] = items.map((item, index) => {
      const title = tag(item, "title");
      const url = tag(item, "link");
      const description = tag(item, "description").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").slice(0, 180);
      const date = tag(item, "pubDate");
      const imageMatch = item.match(/<enclosure[^>]+url=["']([^"']+)["']/i) || item.match(/<media:content[^>]+url=["']([^"']+)["']/i) || item.match(/<img[^>]+src=["']([^"']+)["']/i);
      return { id: url || String(index), title, url, excerpt: description, image: imageMatch?.[1] || null, date: date ? new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "" };
    }).filter((post) => post.title && post.url);
    return Response.json({ posts }, { headers: { "Cache-Control": "s-maxage=900, stale-while-revalidate=3600" } });
  } catch {
    return Response.json({ posts: [], error: "Unable to load Substack posts" }, { status: 502 });
  }
}