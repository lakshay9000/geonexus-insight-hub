import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";
import type { ArticleRecord } from "@/lib/articles.functions";
import type { YouTubeShort } from "@/lib/youtube.functions";

export function PublishedArticleGrid({
  articles,
  shorts = [],
  emptyMessage = "Original analysis and explainers from the GeoNexus360 desk.",
}: {
  articles: ArticleRecord[];
  shorts?: YouTubeShort[];
  emptyMessage?: string;
}) {
  if (articles.length === 0) {
    return <p className="border-t border-gold/15 pt-8 text-[0.95rem] leading-[1.8] text-foreground/60">{emptyMessage}</p>;
  }

  const videosById = new Map(shorts.map((short) => [short.id, short]));
  return (
    <div className="grid grid-cols-1 border-t border-gold/15 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
      {articles.map((article) => {
        const related = article.related_youtube_id ? videosById.get(article.related_youtube_id) : undefined;
        return (
          <article key={article.id} className="group min-w-0 border-b border-gold/15 py-7 sm:py-8">
            <Link to="/article/$slug" params={{ slug: article.slug }} className="block">
              {article.cover_image && (
                <div className="mb-6 aspect-[16/9] overflow-hidden border border-gold/15 bg-navy-surface">
                  <img src={article.cover_image} alt={article.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                </div>
              )}
              <div className="font-display text-[10px] uppercase tracking-[0.22em] text-gold-bright/80">
                {article.category || "GeoNexus360"}
                {article.published_at && <span className="ml-3 text-foreground/45">{new Date(article.published_at).toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })}</span>}
              </div>
              <h3 className="mt-4 font-serif text-[1.35rem] leading-snug text-gold transition-colors duration-300 group-hover:text-gold-bright">{article.title}</h3>
              {article.summary && <p className="mt-4 text-[0.98rem] leading-[1.75] text-foreground/70">{article.summary}</p>}
              <span className="mt-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Read Article <ArrowUpRight size={13} /></span>
            </Link>
            {related && (
              <a href={related.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright hover:text-orange-accent">
                <Play size={12} fill="currentColor" /> Watch Related Short
              </a>
            )}
          </article>
        );
      })}
    </div>
  );
}

export function ArticleBody({ article }: { article: ArticleRecord }) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <div className="font-display text-[10px] uppercase tracking-[0.3em] text-gold-bright/80">{article.category || "GeoNexus360"}</div>
      <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.15] text-gold sm:text-5xl">{article.title}</h1>
      {article.summary && <p className="mt-5 text-lg leading-[1.75] text-foreground/75">{article.summary}</p>}
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-b border-gold/15 pb-6 text-xs uppercase tracking-[0.14em] text-foreground/55">
        <span>{article.author_name}</span>
        {article.published_at && <time dateTime={article.published_at}>{new Date(article.published_at).toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>}
      </div>
      {article.cover_image && <img src={article.cover_image} alt={article.title} className="mt-8 max-h-[36rem] w-full border border-gold/15 object-cover" />}
      <div className="mt-10 space-y-6 text-[1.08rem] leading-[1.9] text-foreground/85">
        {article.content.map((block, index) => block.type === "heading" ? (
          <h2 key={`${index}-${block.text}`} className="pt-5 font-serif text-2xl font-semibold leading-snug text-gold">{block.text}</h2>
        ) : (
          <p key={`${index}-${block.text}`} className="whitespace-pre-wrap">{block.text}</p>
        ))}
      </div>
      {article.sources.length > 0 && (
        <section className="mt-14 border-t border-gold/15 pt-7">
          <h2 className="font-display text-[10px] uppercase tracking-[0.28em] text-gold-bright">Sources & References</h2>
          <ol className="mt-4 space-y-3 text-sm text-foreground/70">
            {article.sources.map((source, index) => <li key={`${source.url}-${index}`}><a href={source.url} target="_blank" rel="noopener noreferrer" className="underline decoration-gold/35 underline-offset-4 hover:text-gold">{source.title} <ArrowUpRight className="inline" size={13} /></a></li>)}
          </ol>
        </section>
      )}
    </article>
  );
}