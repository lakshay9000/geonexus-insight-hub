import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { topics } from "@/components/site/data";

export const Route = createFileRoute("/topics")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Topics — GeoNexus360" },
      { name: "description", content: "Explore GeoNexus360 topics: India, China, US, Russia, Europe, Middle East, Indo-Pacific, critical minerals, rare earths, energy, trade, AI, maritime security and supply chains." },
      { property: "og:title", content: "Topics — GeoNexus360" },
      { property: "og:description", content: "The forces reshaping the 21st century, organised by lens." },
      { property: "og:url", content: "/topics" },
    ],
    links: [{ rel: "canonical", href: "/topics" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Explore Topics"
        title="Every lens on global power."
        subtitle="Pick a region, a domain or a strategic resource. Each topic anchors a growing library of visual explainers."
      />
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t, i) => (
            <div
              key={t}
              className="group relative overflow-hidden rounded-lg border border-navy bg-navy-surface/60 p-6 transition-all hover:border-[oklch(0.72_0.2_55)] hover:-translate-y-1 hover:shadow-gold-glow"
            >
              <div className="font-display text-[11px] uppercase tracking-[0.35em] text-gold-bright/70">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-3 font-serif text-2xl text-gold transition-colors group-hover:text-[oklch(0.72_0.2_55)]">
                {t}
              </h3>
              <span className="pointer-events-none absolute -right-8 -bottom-8 text-8xl font-serif text-[oklch(0.82_0.15_85_/_0.05)] transition-all group-hover:text-[oklch(0.72_0.2_55_/_0.1)] group-hover:scale-110">
                ◆
              </span>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}