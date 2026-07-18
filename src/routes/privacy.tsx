import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/privacy")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Privacy Policy — GeoNexus360" },
      { name: "description", content: "How GeoNexus360 handles data, cookies and third-party embeds." },
      { property: "og:title", content: "Privacy Policy — GeoNexus360" },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-20 text-foreground/75 space-y-6 leading-relaxed">
        <p>GeoNexus360 respects your privacy. We do not collect personal data directly through this website. Embedded YouTube and Instagram content may set their own cookies.</p>
        <p>Analytics, when enabled, are used only in aggregate to understand which topics resonate with our audience.</p>
        <p>For any privacy-related questions, please contact us at <a href="mailto:connectgeonexus@gmail.com" className="text-gold underline underline-offset-4 hover:text-[oklch(0.72_0.2_55)]">connectgeonexus@gmail.com</a>.</p>
      </section>
    </PageShell>
  );
}