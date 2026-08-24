import type { SubstackPost } from "./substack.functions";

function decodeEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCharCode(Number(d)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h: string) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'");
}

function tag(block: string, name: string): string | null {
  const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  return match ? decodeEntities(match[1]).trim() : null;
}

function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function excerptFrom(text: string, max = 220): string {
  const clean = stripHtml(text);
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[,;:.\-\s]+$/, "")}…`;
}

export function parseSubstackFeed(xml: string): SubstackPost[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];

  const posts: SubstackPost[] = [];
  for (const block of items) {
    const link = tag(block, "link");
    if (!link) continue;

    const title = tag(block, "title") ?? "Untitled";
    const description = tag(block, "description") ?? "";
    const content = tag(block, "content:encoded") ?? "";
    const pubDate = tag(block, "pubDate") ?? "";

    const enclosure = block.match(/<enclosure[^>]*url="([^"]+)"/i)?.[1] ?? null;
    const inlineImage = content.match(/<img[^>]*src="([^"]+)"/i)?.[1] ?? null;

    const category = tag(block, "category");

    let publishedAt = "";
    if (pubDate) {
      const parsed = new Date(pubDate);
      if (!Number.isNaN(parsed.getTime())) publishedAt = parsed.toISOString();
    }

    posts.push({
      id: tag(block, "guid") ?? link,
      title,
      url: link,
      excerpt: excerptFrom(description || content),
      image: enclosure ? decodeEntities(enclosure) : inlineImage ? decodeEntities(inlineImage) : null,
      category: category && category.length > 0 ? category : null,
      publishedAt,
    });
  }

  return sortPosts(dedupe(posts));
}

function dedupe(posts: SubstackPost[]): SubstackPost[] {
  const seen = new Set<string>();
  const out: SubstackPost[] = [];
  for (const post of posts) {
    const key = post.url.replace(/[?#].*$/, "").replace(/\/$/, "").toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(post);
  }
  return out;
}

function sortPosts(posts: SubstackPost[]): SubstackPost[] {
  return [...posts].sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));
}

/** Fresh feed items win; cached-only items are preserved as archive. */
export function mergePosts(fresh: SubstackPost[], cached: SubstackPost[]): SubstackPost[] {
  return sortPosts(dedupe([...fresh, ...cached]));
}
