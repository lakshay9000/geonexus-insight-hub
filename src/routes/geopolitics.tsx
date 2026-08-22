import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { EditorialGrid, WatchCTA } from "@/components/site/sections";
import { geopoliticsConcepts } from "@/components/site/data";

export const Route = createFileRoute("/geopolitics")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Geopolitics Explained | GeoNexus360" },
      { name: "description", content: "Geopolitical explainers on international relations, strategic competition, diplomacy, defence, energy security, critical minerals, trade and economic power." },
      { property: "og:title", content: "Geopolitics Explained" },
      { property: "og:description", content: "The forces shaping global power, explained clearly." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/geopolitics" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Geopolitics"
        title="The forces shaping global power."
        subtitle="Strategic competition, diplomacy, defence, energy security, critical minerals and trade — explained through evergreen, educational formats."
      />
      <section className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-28">
        <EditorialGrid items={geopoliticsConcepts} />
      </section>
      <WatchCTA />
    </PageShell>
  );
}
