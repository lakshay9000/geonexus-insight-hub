import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";

const resources = [
  { title: "Glossary of Geopolitics", desc: "Key terms — from strategic autonomy to hedging, deterrence and grey-zone conflict." },
  { title: "Primer: Critical Minerals", desc: "Why lithium, cobalt, nickel and rare earths sit at the heart of 21st-century power." },
  { title: "Primer: Semiconductors", desc: "The full stack — from EUV and fabs to packaging, HBM and AI accelerators." },
  { title: "Primer: Energy Security", desc: "Oil, gas, LNG, nuclear and the routes and chokepoints that move them." },
  { title: "Reading List", desc: "Curated books, journals and reports for a deeper dive into international affairs." },
  { title: "Data Sources", desc: "Where GeoNexus360 sources statistics, satellite data and open-source intelligence." },
] as const;

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
  head: () => ({
    meta: [
      { title: "Resources — GeoNexus360" },
      { name: "description", content: "Primers, glossaries and reading lists on geopolitics, defence, energy, semiconductors and critical minerals." },
      { property: "og:title", content: "Resources — GeoNexus360" },
      { property: "og:description", content: "Learn the language of global power — glossaries, primers and reading lists." },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
});

function ResourcesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resources"
        title="The language of global power."
        subtitle="Primers, glossaries and reading lists to help you go deeper on any of GeoNexus360's core topics."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((r) => (
            <article
              key={r.title}
              className="hover-lift group flex flex-col rounded-lg border border-navy bg-navy-surface/60 p-8 hover:border-[oklch(0.72_0.2_55_/_0.5)] hover:shadow-gold-glow"
            >
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold-bright/80">Resource</div>
              <h3 className="mt-3 font-serif text-2xl leading-snug text-gold group-hover:text-[oklch(0.72_0.2_55)]">{r.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">{r.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}