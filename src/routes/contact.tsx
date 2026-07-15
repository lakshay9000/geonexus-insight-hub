import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { ContactBlock } from "@/components/site/sections";

export const Route = createFileRoute("/contact")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Contact — GeoNexus360" },
      { name: "description", content: "Follow GeoNexus360 on YouTube and Instagram, or reach us by email for collaborations, story tips and press enquiries." },
      { property: "og:title", content: "Contact — GeoNexus360" },
      { property: "og:description", content: "Get in touch with the GeoNexus360 team." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Get in touch."
        subtitle="For collaborations, story tips or press enquiries — we're always listening."
      />
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
        <ContactBlock />
      </section>
    </PageShell>
  );
}