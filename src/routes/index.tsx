import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageShell } from "@/components/site/PageShell";
import {
  Hero,
  SectionHeader,
  DevelopmentsGrid,
  ShortsGrid,
  EditorialGrid,
  AboutSummary,
  FeaturedShort,
  CredibilityStrip,
  WatchCTA,
} from "@/components/site/sections";
import { PublishedArticleGrid } from "@/components/site/ArticleCards";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { latestShortsQueryOptions } from "@/lib/youtube.functions";
import { analysisQueryOptions } from "@/lib/substack.functions";
import { DeskSection } from "@/components/site/substack";
import { publishedArticlesQueryOptions } from "@/lib/articles.functions";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(latestShortsQueryOptions()),
      context.queryClient.ensureQueryData(analysisQueryOptions()),
      context.queryClient.ensureQueryData(publishedArticlesQueryOptions()),
    ]);
  },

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
      { title: "GeoNexus360 — History, Politics & Geopolitics Explained" },
      { name: "description", content: "GeoNexus360 decodes the history, politics and geopolitics behind the headlines — turning complex global affairs into concise, educational insights." },
      { property: "og:title", content: "GeoNexus360 — History, Politics & Geopolitics Explained" },
      { property: "og:description", content: "Geopolitics, international relations, history and political ideas, explained concisely." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function SectionLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="hidden lg:inline-flex items-center gap-2 whitespace-nowrap pb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:text-[oklch(0.72_0.2_55)]"
    >
      {label} <ArrowRight size={14} />
    </Link>
  );
}

function Index() {
  const { data } = useSuspenseQuery(latestShortsQueryOptions());
  const { data: analysis } = useSuspenseQuery(analysisQueryOptions());
  const { data: articles } = useSuspenseQuery(publishedArticlesQueryOptions());
  const shorts = data.shorts;

  const featuredShort = shorts[0];
  const latestShorts = shorts.slice(1, 7);

  return (
    <PageShell>
      <Hero />

      <CredibilityStrip />

      <FeaturedShort short={featuredShort} />

      {/* LATEST WORLD DEVELOPMENTS */}
      <section id="world" className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Latest World Developments"
            title="What is happening now, explained."
            description="Current geopolitical developments and the latest one-minute explainers from our YouTube Shorts library."
          />
          <SectionLink to="/world" label="All Developments" />
        </div>
          <DevelopmentsGrid items={shorts.slice(0, 6)} />
        <div className="mt-16">
          <ShortsGrid items={latestShorts} />
        </div>
      </section>

      {/* UNDERSTAND THE STORY */}
      <section id="history" className="border-y border-navy bg-navy-surface/30">
        <div className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Understand the Story"
              title="Every headline has a history."
              description="Historical background and context — wars, treaties, independence stories and the turning points that shaped today's world."
            />
            <SectionLink to="/history" label="All History" />
          </div>
          <PublishedArticleGrid articles={articles.filter((article) => article.category.toLowerCase().includes("history")).slice(0, 6)} shorts={shorts} emptyMessage="No published history articles yet. New work will appear here when it is ready." />
        </div>
      </section>

      {/* GEOPOLITICS EXPLAINED */}
      <section id="geopolitics" className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Geopolitics Explained"
            title="The forces shaping global power."
            description="Evergreen strategic explainers — chokepoints, deterrence, economic statecraft, critical minerals and technology."
          />
          <SectionLink to="/geopolitics" label="All Geopolitics" />
        </div>
        <PublishedArticleGrid articles={articles.filter((article) => article.category.toLowerCase().includes("geopolitics")).slice(0, 6)} shorts={shorts} emptyMessage="No published geopolitics explainers yet. New work will appear here when it is ready." />
      </section>

      {/* POLITICS & IDEAS */}
      <section id="politics-ideas" className="border-y border-navy bg-navy-surface/30">
        <div className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Politics & Ideas"
              title="The ideas behind the interests."
              description="Political theories, ideologies and international-relations concepts, connected to real-world developments."
            />
            <SectionLink to="/politics-ideas" label="All Ideas" />
          </div>
          <PublishedArticleGrid articles={articles.filter((article) => /politics|international relations|ideas/i.test(article.category)).slice(0, 6)} shorts={shorts} emptyMessage="No published politics or international-relations articles yet. New work will appear here when it is ready." />
        </div>
      </section>

      {/* EXPLORE COUNTRIES */}
      <section id="countries" className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Explore Countries"
            title="Power, seen country by country."
            description="History, politics, foreign policy, economy, defence and strategic interests — nation by nation."
          />
          <SectionLink to="/countries" label="All Countries" />
        </div>
        <PublishedArticleGrid articles={articles.filter((article) => /india|china|united states|russia|europe|middle east/i.test(article.category)).slice(0, 6)} shorts={shorts} emptyMessage="Country coverage will appear here as original articles are published." />
      </section>

      {/* FROM THE GEONEXUS360 DESK */}
      <DeskSection posts={analysis.posts} />

      {/* WATCH GEONEXUS360 */}
      <WatchCTA />


      <section id="about" className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
        <AboutSummary />
      </section>
    </PageShell>
  );
}
