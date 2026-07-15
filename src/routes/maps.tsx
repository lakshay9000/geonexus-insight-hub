import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";

const maps = [
  { title: "Global Energy Chokepoints", desc: "Hormuz, Malacca, Bab el-Mandeb, Suez, Panama — the arteries of global trade." },
  { title: "Semiconductor Supply Chain", desc: "From EUV lithography in the Netherlands to fabrication in Taiwan and packaging in Malaysia." },
  { title: "Critical Minerals Map", desc: "Lithium triangle, rare-earth mines and processing hubs powering the energy transition." },
  { title: "Indo-Pacific Naval Presence", desc: "Carrier groups, bases and disputed waters across the Pacific and Indian Oceans." },
  { title: "Undersea Cables & Data Routes", desc: "The invisible fibre backbone of the internet — and its geopolitical chokepoints." },
  { title: "BRICS+ vs G7 Economies", desc: "Shifting share of global GDP, trade and reserve currencies." },
] as const;

export const Route = createFileRoute("/maps")({
  component: MapsPage,
  head: () => ({
    meta: [
      { title: "Maps — GeoNexus360" },
      { name: "description", content: "Interactive strategic maps: energy chokepoints, semiconductor supply chains, critical minerals, naval presence and data cables." },
      { property: "og:title", content: "Maps — GeoNexus360" },
      { property: "og:description", content: "Visual maps of the world's most consequential strategic flows." },
      { property: "og:url", content: "/maps" },
    ],
    links: [{ rel: "canonical", href: "/maps" }],
  }),
});

function MapsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Maps"
        title="Visualising global power."
        subtitle="Chokepoints, supply chains, alliances and flows — the maps behind the headlines."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {maps.map((m) => (
            <article
              key={m.title}
              className="hover-lift group flex flex-col rounded-lg border border-navy bg-navy-surface/60 p-8 hover:border-[oklch(0.72_0.2_55_/_0.5)] hover:shadow-gold-glow"
            >
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold-bright/80">Map</div>
              <h3 className="mt-3 font-serif text-2xl leading-snug text-gold group-hover:text-[oklch(0.72_0.2_55)]">{m.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">{m.desc}</p>
              <div className="mt-6 text-[10px] uppercase tracking-[0.3em] text-foreground/40">Coming soon</div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}