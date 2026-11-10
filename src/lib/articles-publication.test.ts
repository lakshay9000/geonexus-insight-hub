import { describe, expect, it } from "vitest";

type Status = "draft" | "published" | "scheduled" | "unpublished";

function isPublic(status: Status, publishedAt: string | null, now: number): boolean {
  return status === "published" && publishedAt !== null && new Date(publishedAt).getTime() <= now;
}

describe("article public visibility", () => {
  const now = new Date("2026-11-07T12:00:00.000Z").getTime();

  it.each(["draft", "scheduled", "unpublished"] as const)("hides %s articles", (status) => {
    expect(isPublic(status, "2026-11-07T11:00:00.000Z", now)).toBe(false);
  });

  it("shows a published article with a publication time in the past", () => {
    expect(isPublic("published", "2026-11-07T11:00:00.000Z", now)).toBe(true);
  });

  it("hides published articles scheduled for the future", () => {
    expect(isPublic("published", "2026-11-07T13:00:00.000Z", now)).toBe(false);
  });
});