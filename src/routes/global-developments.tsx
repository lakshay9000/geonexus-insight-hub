import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { DevelopmentsGrid } from "@/components/site/sections";

export const Route = createFileRoute("/global-developments")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Global Developments — GeoNexus360" },
      { name: "description", content: "A curated newsroom of the geopolitical, defence, trade, energy and technology stories shaping the decade." },
      { property: "og:title", content: "Global Developments — GeoNexus360" },
      { property: "og:description", content: "The world's most consequential strategic shifts, decoded weekly." },
      { property: "og:url", content: "/global-developments" },
    ],
    links: [{ rel: "canonical", href: "/global-developments" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Global Developments"
        title="A newsroom for the reordering world."
        subtitle="Placeholder briefs on the shifts we're tracking across geopolitics, defence, trade, energy, minerals and technology. Real updates will replace these entries."
      />
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <DevelopmentsGrid />
      </section>
    </PageShell>
  );
}