import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { AboutSummary, SectionHeader } from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — GeoNexus360" },
      { name: "description", content: "GeoNexus360 is an independent digital media platform decoding geopolitics, defence, trade, energy and technology through concise, data-driven visual storytelling." },
      { property: "og:title", content: "About — GeoNexus360" },
      { property: "og:description", content: "Our mission: make complex geopolitics visual, concise and accessible." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function About() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our Mission"
        title="Making global power legible."
        subtitle="We believe the most consequential decisions of our time are being made in geopolitics, defence, trade and technology — and that they deserve to be understood by more than a handful of specialists."
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <AboutSummary />
      </section>
      <section className="border-t border-navy bg-navy-surface/30">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-10 lg:py-28">
          <SectionHeader eyebrow="Why Visual Storytelling" title="Because attention is the new scarcity." />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Concise", d: "Under 90 seconds. One idea. One strategic shift. No filler." },
              { n: "02", t: "Data-Driven", d: "Every claim tied to a source, a map, a chart or a first-principles argument." },
              { n: "03", t: "Visual", d: "Maps, timelines and motion — because geopolitics is inherently spatial." },
            ].map((c) => (
              <div key={c.n} className="rounded-lg border border-navy bg-navy-surface/60 p-8 hover-lift hover:border-[oklch(0.72_0.2_55_/_0.5)]">
                <div className="font-display text-3xl text-gold-bright">{c.n}</div>
                <h3 className="mt-3 font-serif text-xl text-gold">{c.t}</h3>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}