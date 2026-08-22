import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { DevelopmentsGrid, SectionHeader, ShortsGrid } from "@/components/site/sections";
import { latestShortsQueryOptions } from "@/lib/youtube.functions";

export const Route = createFileRoute("/world")({
  loader: ({ context }) => context.queryClient.ensureQueryData(latestShortsQueryOptions()),
  component: Page,
  errorComponent: ({ error }) => (
    <div role="alert" className="p-8 text-center text-red-500">
      {error.message}
    </div>
  ),
  head: () => ({
    meta: [
      { title: "World — Global Developments Explained | GeoNexus360" },
      { name: "description", content: "Current global developments, major international news and concise explanations of what is happening now across geopolitics, defence, trade and energy." },
      { property: "og:title", content: "World — Global Developments Explained" },
      { property: "og:description", content: "What is happening in the world right now, decoded concisely." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/world" }],
  }),
});

function Page() {
  const { data } = useSuspenseQuery(latestShortsQueryOptions());
  const shorts = data.shorts;

  return (
    <PageShell>
      <PageHero
        eyebrow="World"
        title="What is happening — and why it matters."
        subtitle="Current global developments and major international news, explained concisely and without noise."
      />
      <section className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-28">
        <SectionHeader eyebrow="Latest Developments" title="The world this week." />
        <DevelopmentsGrid shorts={shorts} />
      </section>
      <section className="border-t border-navy bg-navy-surface/25">
        <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-28">
          <SectionHeader
            eyebrow="Latest Shorts"
            title="One minute explainers on today's developments."
          />
          <ShortsGrid items={shorts.slice(0, 6)} />
        </div>
      </section>
    </PageShell>
  );
}
