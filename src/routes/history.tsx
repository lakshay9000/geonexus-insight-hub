import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { EditorialGrid, WatchCTA } from "@/components/site/sections";
import { historyExplainers } from "@/components/site/data";

export const Route = createFileRoute("/history")({
  component: Page,
  head: () => ({
    meta: [
      { title: "History Behind the Headlines | GeoNexus360" },
      { name: "description", content: "Historical background behind today's world: wars and battles, independence stories, political turning points, timelines and archival context." },
      { property: "og:title", content: "History Behind the Headlines" },
      { property: "og:description", content: "The historical context that explains today's geopolitics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/history" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="History"
        title="Today's world has a past."
        subtitle="Wars and battles, independence stories, treaties and political turning points — the historical background behind current global affairs."
      />
      <section className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-28">
        <EditorialGrid items={historyExplainers} />
      </section>
      <WatchCTA />
    </PageShell>
  );
}
