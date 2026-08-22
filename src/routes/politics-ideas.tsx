import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { EditorialGrid, WatchCTA } from "@/components/site/sections";
import { politicsIdeas } from "@/components/site/data";

export const Route = createFileRoute("/politics-ideas")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Politics & Ideas — Theories and Ideologies | GeoNexus360" },
      { name: "description", content: "Political theories, ideologies and international-relations concepts — connected to real-world geopolitical developments." },
      { property: "og:title", content: "Politics & Ideas — Theories and Ideologies" },
      { property: "og:description", content: "The political ideas behind global affairs, explained." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/politics-ideas" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Politics & Ideas"
        title="The ideas behind the interests."
        subtitle="Political theories, ideologies and international-relations concepts — linked to the developments they help explain."
      />
      <section className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-28">
        <EditorialGrid items={politicsIdeas} />
      </section>
      <WatchCTA />
    </PageShell>
  );
}
