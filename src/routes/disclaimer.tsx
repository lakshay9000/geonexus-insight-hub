import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/disclaimer")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Disclaimer — GeoNexus360" },
      { name: "description", content: "Editorial disclaimer for GeoNexus360 content." },
      { property: "og:title", content: "Disclaimer — GeoNexus360" },
      { property: "og:url", content: "/disclaimer" },
    ],
    links: [{ rel: "canonical", href: "/disclaimer" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title="Disclaimer" />
      <section className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-20 text-foreground/75 space-y-6 leading-relaxed">
        <p>GeoNexus360 is an independent digital media platform. All content is produced for informational and educational purposes only and does not constitute investment, legal, defence or policy advice.</p>
        <p>Views expressed are those of the authors and do not represent any government, institution or organisation. While every effort is made to ensure accuracy, geopolitical situations evolve rapidly and readers are encouraged to consult primary sources.</p>
        <p>Third-party trademarks, logos and imagery remain the property of their respective owners.</p>
      </section>
    </PageShell>
  );
}