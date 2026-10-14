import { describe, expect, test } from "bun:test";
import { latestPosts, normalizePosts } from "../src/lib/substack-parse";
import type { SubstackPost } from "../src/lib/substack.functions";

const makePost = (id: string, publishedAt: string, url = `https://geonexus360.substack.com/p/${id}`): SubstackPost => ({
  id,
  title: id,
  url,
  excerpt: "",
  image: null,
  category: null,
  publishedAt,
});

describe("Substack article ordering and selection", () => {
  test("normalizes by publication timestamp, newest first", () => {
    const posts = normalizePosts([
      makePost("older", "2026-03-01T10:00:00.000Z"),
      makePost("newest", "2026-03-02T09:00:00.000Z"),
      makePost("middle", "2026-03-01T12:00:00.000Z"),
    ]);

    expect(posts.map((post) => post.id)).toEqual(["newest", "middle", "older"]);
  });

  test("deduplicates URLs with query strings and fragments", () => {
    const posts = normalizePosts([
      makePost("older-copy", "2026-03-01T10:00:00.000Z", "https://geonexus360.substack.com/p/story?utm_source=feed"),
      makePost("latest-copy", "2026-03-02T10:00:00.000Z", "https://geonexus360.substack.com/p/story#comments"),
    ]);

    expect(posts).toHaveLength(1);
    expect(posts[0]?.id).toBe("latest-copy");
  });

  test("the homepage selector returns only the three newest articles", () => {
    const posts = Array.from({ length: 5 }, (_, index) =>
      makePost(`post-${index}`, `2026-03-0${index + 1}T10:00:00.000Z`),
    );

    expect(latestPosts(posts).map((post) => post.id)).toEqual(["post-4", "post-3", "post-2"]);
  });
});