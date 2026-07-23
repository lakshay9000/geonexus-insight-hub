import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { ShortsGrid } from "@/components/site/sections";
import { YOUTUBE_URL } from "@/components/site/data";
import { Play } from "lucide-react";
import { latestShortsQueryOptions, formatDate } from "@/lib/youtube.functions";

export const Route = createFileRoute("/videos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(latestShortsQueryOptions()),
  component: Videos,
  errorComponent: ({ error }) => (
    <div role="alert" className="p-8 text-center text-red-500">
      {error.message}
    </div>
  ),
  notFoundComponent: () => (
    <div className="p-8 text-center text-foreground/70">Page not found.</div>
  ),
  head: () => ({
    meta: [
      { title: "Videos — GeoNexus360 YouTube Shorts" },
      { name: "description", content: "Concise, data-driven YouTube Shorts on geopolitics, defence, global trade, energy security, semiconductors, AI and India's strategic interests." },
      { property: "og:title", content: "Videos — GeoNexus360" },
      { property: "og:description", content: "Watch our latest visual explainers on global power and strategy." },
      { property: "og:url", content: "/videos" },
    ],
    links: [{ rel: "canonical", href: "/videos" }],
  }),
});

function Videos() {
  const { data } = useSuspenseQuery(latestShortsQueryOptions());
  const shorts = data.shorts;
  const lastUpdated = data.fetchedAt ? `Updated ${formatDate(data.fetchedAt)}` : "Latest";
  const BATCH = 24;
  const [visible, setVisible] = useState(BATCH);
  const displayed = shorts.slice(0, visible);
  const hasMore = visible < shorts.length;

  return (
    <PageShell>
      <PageHero
        eyebrow="Videos"
        title="Watch the world, one minute at a time."
        subtitle="Our latest YouTube Shorts on geopolitics, defence, trade, energy and technology."
      />
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm uppercase tracking-[0.3em] text-foreground/60">
            {lastUpdated} · Showing {displayed.length} of {shorts.length} Shorts
          </p>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.82_0.15_85)] to-[oklch(0.72_0.2_55)] px-5 py-2.5 text-sm font-semibold text-[oklch(0.16_0.06_260)] transition-transform hover:scale-105"
          >
            <Play size={14} fill="currentColor" /> Open YouTube Channel
          </a>
        </div>
        <ShortsGrid items={displayed} />
        {hasMore && (
          <div className="mt-14 flex justify-center">
            <button
              onClick={() => setVisible((v) => v + BATCH)}
              className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.15_85_/_0.5)] bg-transparent px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.25em] text-gold-bright transition-all hover:border-[oklch(0.72_0.2_55)] hover:text-[oklch(0.72_0.2_55)] hover:bg-[oklch(0.72_0.2_55_/_0.08)]"
            >
              Load More Shorts
            </button>
          </div>
        )}
      </section>
    </PageShell>
  );
}
