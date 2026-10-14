import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { AnalysisGrid } from "@/components/site/substack";
import { analysisQueryOptions, SUBSTACK_URL } from "@/lib/substack.functions";
import { normalizePosts } from "@/lib/substack-parse";

export const Route = createFileRoute("/analysis")({
  loader: ({ context }) => context.queryClient.ensureQueryData(analysisQueryOptions()),
  component: Page,
  errorComponent: ({ error }) => (
    <div role="alert" className="p-8 text-center text-red-500">
      {error.message}
    </div>
  ),
  head: () => ({
    meta: [
      { title: "GeoNexus360 Analysis — Geopolitics & History Explained" },
      {
        name: "description",
        content:
          "Independent analysis and educational explainers on geopolitics, history, international relations, diplomacy and the forces shaping our world.",
      },
      { property: "og:title", content: "GeoNexus360 Analysis" },
      {
        property: "og:description",
        content:
          "Independent analysis and educational explainers on geopolitics, history, international relations, diplomacy and the forces shaping our world.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/analysis" }],
  }),
});

function Page() {
  const { data } = useSuspenseQuery(analysisQueryOptions());
  const posts = normalizePosts(data.posts);

  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const PAGE_SIZE = 12;
  const [visible, setVisible] = useState(PAGE_SIZE);

  const topics = useMemo(() => {
    const set = new Set<string>();
    for (const p of posts) if (p.category) set.add(p.category);
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (topic !== "all" && p.category !== topic) return false;
      if (!q) return true;
      return `${p.title} ${p.excerpt} ${p.category ?? ""}`.toLowerCase().includes(q);
    });
  }, [posts, query, topic]);

  const shown = filtered.slice(0, visible);

  return (
    <PageShell>
      <PageHero
        eyebrow="From the GeoNexus360 Desk"
        title="GeoNexus360 Analysis"
        subtitle="Independent analysis and educational explainers on geopolitics, history, international relations, diplomacy and the forces shaping our world."
      />

      <section className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-6 border-b border-[oklch(0.762_0.128_86_/_0.14)] pb-8 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative flex w-full max-w-[420px] items-center">
            <Search size={15} className="absolute left-4 text-gold/60" aria-hidden />
            <span className="sr-only">Search analysis</span>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(PAGE_SIZE);
              }}
              placeholder="Search analysis"
              className="w-full rounded-full border border-[oklch(0.762_0.128_86_/_0.22)] bg-[oklch(0.12_0.02_265_/_0.7)] py-3 pl-11 pr-5 text-sm text-foreground/90 placeholder:text-foreground/40 outline-none transition-colors focus:border-[oklch(0.762_0.128_86_/_0.55)]"
            />
          </label>

          {topics.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {["all", ...topics].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTopic(t);
                    setVisible(PAGE_SIZE);
                  }}
                  className={`rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${
                    topic === t
                      ? "border-[oklch(0.762_0.128_86_/_0.6)] bg-[oklch(0.762_0.128_86_/_0.12)] text-gold"
                      : "border-[oklch(0.762_0.128_86_/_0.18)] text-white/55 hover:text-gold"
                  }`}
                >
                  {t === "all" ? "All Topics" : t}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="mt-8 font-display text-[10px] uppercase tracking-[0.32em] text-white/45">
          {filtered.length} {filtered.length === 1 ? "Article" : "Articles"}
        </p>

        <div className="mt-8">
          <AnalysisGrid
            posts={shown}
            emptyMessage={
              posts.length === 0
                ? "New analysis from the GeoNexus360 desk will appear here shortly."
                : "No articles match your search."
            }
          />
        </div>

        {filtered.length > shown.length && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-full border border-[oklch(0.762_0.128_86_/_0.4)] px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-[oklch(0.762_0.128_86_/_0.1)]"
            >
              Load More Analysis
            </button>
          </div>
        )}


        <div className="mt-14">
          <a
            href={SUBSTACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:text-[oklch(0.72_0.2_55)]"
          >
            Read more analysis on Substack <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
