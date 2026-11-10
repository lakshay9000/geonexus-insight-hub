import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleBody } from "@/components/site/ArticleCards";
import { PageShell } from "@/components/site/PageShell";
import { getPublishedArticle } from "@/lib/articles.functions";

export const Route = createFileRoute("/article/$slug")({
  loader: async ({ params }) => {
    const article = await getPublishedArticle({ data: { slug: params.slug } });
    if (!article) throw notFound();
    return article;
  },
  component: ArticlePage,
  head: ({ loaderData }) => {
    const article = loaderData;
    const title = article?.seo_title || article?.title || "Article — GeoNexus360";
    const description = article?.meta_description || article?.summary || "Original analysis and educational explainers from GeoNexus360.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(article?.cover_image ? [{ property: "og:image", content: article.cover_image }, { name: "twitter:image", content: article.cover_image }] : []),
        { name: "robots", content: "index, follow" },
      ],
      links: article ? [{ rel: "canonical", href: `/article/${article.slug}` }] : [],
      scripts: article ? [{ type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description,
        datePublished: article.published_at,
        author: { "@type": "Person", name: article.author_name },
        publisher: { "@type": "Organization", name: "GeoNexus360" },
        ...(article.cover_image ? { image: article.cover_image } : {}),
        mainEntityOfPage: `/article/${article.slug}`,
        keywords: article.keywords,
      }) }] : [],
    };
  },
});

function ArticlePage() {
  const article = Route.useLoaderData();
  return <PageShell><ArticleBody article={article} /></PageShell>;
}