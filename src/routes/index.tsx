import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageShell } from "@/components/site/PageShell";
import {
  Hero,
  SectionHeader,
  DevelopmentsGrid,
  ShortsGrid,
  TopicsCloud,
  AboutSummary,
  ContactBlock,
  FeaturedShort,
  CredibilityStrip,
} from "@/components/site/sections";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { latestShortsQueryOptions } from "@/lib/youtube.functions";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(latestShortsQueryOptions()),
  component: Index,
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
      { title: "GeoNexus360 — Understanding Global Power, Economics & Strategy" },
      { name: "description", content: "Concise, data-driven YouTube Shorts explaining geopolitics, international relations, defence, global trade, energy security, critical minerals, semiconductors and India's strategic interests." },
      { property: "og:title", content: "GeoNexus360 — Understanding Global Power, Economics & Strategy" },
      { property: "og:description", content: "Independent digital media platform decoding geopolitics and strategy through visual explainers." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  const { data } = useSuspenseQuery(latestShortsQueryOptions());
  const shorts = data.shorts;
  const featuredShort = shorts[0];
  const latestShorts = shorts.slice(1, 7);

  return (
    <PageShell>
      <Hero />

      <CredibilityStrip />

      <FeaturedShort short={featuredShort} />

      <section id="developments" className="mx-auto max-w-[1280px] px-6 py-32 lg:px-10 lg:py-44">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Global Developments"
            title="The world, decoded weekly."
            description="A curated newsroom of the geopolitical, economic and strategic stories shaping the decade."
          />
          <Link to="/global-developments" className="hidden lg:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold hover:text-[oklch(0.72_0.2_55)] transition-colors whitespace-nowrap pb-4">
            All Developments <ArrowRight size={14} />
          </Link>
        </div>
        <DevelopmentsGrid limit={6} shorts={shorts} />
      </section>

      <section className="border-y border-navy bg-navy-surface/30">
        <div className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Latest YouTube Shorts"
              title="One minute. One idea. One strategic shift."
            />
            <Link to="/videos" className="hidden lg:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold hover:text-[oklch(0.72_0.2_55)] transition-colors whitespace-nowrap pb-4">
              All Videos <ArrowRight size={14} />
            </Link>
          </div>
          <ShortsGrid items={latestShorts} />
        </div>
      </section>

      <section id="topics" className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
        <SectionHeader
          eyebrow="Explore Topics"
          title="The forces reshaping the 21st century."
          description="From great-power rivalry to the strategic minerals powering the energy transition — a lens for every angle of global affairs."
        />
        <TopicsCloud />
      </section>

      <section id="about" className="border-y border-navy bg-navy-surface/30">
        <div className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
          <AboutSummary />
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
        <SectionHeader
          eyebrow="Contact"
          title="Follow, subscribe, get in touch."
          description="For collaborations, story tips or press enquiries, reach us on any of the channels below."
        />
        <ContactBlock />
      </section>
    </PageShell>
  );
}
