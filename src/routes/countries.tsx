import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";

const countries = [
  { name: "India", note: "Strategic autonomy, Indo-Pacific, critical minerals" },
  { name: "China", note: "Rare earths, tech competition, BRI" },
  { name: "United States", note: "Alliances, chip export controls, IRA" },
  { name: "Russia", note: "Energy leverage, Arctic, sanctions" },
  { name: "Japan", note: "Semiconductors, defence normalisation" },
  { name: "Germany", note: "Industrial policy, energy transition" },
  { name: "Saudi Arabia", note: "OPEC+, LNG, Vision 2030" },
  { name: "Iran", note: "Oil chokepoints, proxies, sanctions" },
  { name: "Israel", note: "Regional security, tech, energy" },
  { name: "Australia", note: "AUKUS, critical minerals, Quad" },
  { name: "Brazil", note: "BRICS, agriculture, rare earths" },
  { name: "South Africa", note: "BRICS+, minerals, ports" },
] as const;

export const Route = createFileRoute("/countries")({
  component: CountriesPage,
  head: () => ({
    meta: [
      { title: "Countries — GeoNexus360" },
      { name: "description", content: "Explore GeoNexus360's country coverage: strategic partnerships, energy, minerals, trade and major geopolitical developments." },
      { property: "og:title", content: "Countries — GeoNexus360" },
      { property: "og:description", content: "Country-by-country geopolitical, energy, minerals and trade coverage." },
      { property: "og:url", content: "/countries" },
    ],
    links: [{ rel: "canonical", href: "/countries" }],
  }),
});

function CountriesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Countries"
        title="A world map of strategic coverage."
        subtitle="Explore how each country shapes — and is shaped by — global power, energy, minerals and trade."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c) => (
            <article
              key={c.name}
              className="hover-lift rounded-lg border border-navy bg-navy-surface/60 p-6 hover:border-[oklch(0.72_0.2_55_/_0.5)] hover:shadow-gold-glow"
            >
              <h3 className="font-serif text-2xl text-gold">{c.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">{c.note}</p>
              <div className="mt-4 text-[10px] uppercase tracking-[0.3em] text-gold-bright/70">Coverage expanding</div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}