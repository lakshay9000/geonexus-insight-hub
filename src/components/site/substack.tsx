import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  SUBSTACK_URL,
  formatPostDate,
  type SubstackPost,
} from "@/lib/substack.functions";
import { latestPosts } from "@/lib/substack-parse";

/* ---------- SINGLE ARTICLE CARD ---------- */
export function AnalysisCard({ post }: { post: SubstackPost }) {
  return (
    <article className="group flex min-w-0 flex-col border-b border-gold/15">
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Read ${post.title} on Substack`}
        className="flex h-full flex-col px-0 py-7 transition-colors duration-300 sm:px-6 sm:py-8 sm:[&:nth-child(odd)]:pl-0 lg:px-7"
      >
        {post.image && (
          <div className="mb-6 aspect-[16/9] overflow-hidden border border-gold/15 bg-navy-surface">
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[10px] uppercase tracking-[0.22em] text-gold-bright/80">
          {post.category && <span>{post.category}</span>}
          {post.publishedAt && <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>}
        </div>
        <h3 className="mt-4 font-serif text-[1.35rem] leading-snug text-gold transition-colors duration-300 group-hover:text-gold-bright">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-4 text-[0.98rem] leading-[1.75] text-foreground/70">{post.excerpt}</p>
        )}
        <span className="mt-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold transition-colors group-hover:text-gold-bright">
          Read Analysis <ArrowRight size={13} />
        </span>
      </a>
    </article>
  );
}

/* ---------- GRID ---------- */
export function AnalysisGrid({
  posts,
  limit,
  emptyMessage = "New analysis from the GeoNexus360 desk will appear here shortly.",
}: {
  posts: SubstackPost[];
  limit?: number;
  emptyMessage?: string;
}) {
  const list = latestPosts(posts, limit ?? posts.length);

  if (list.length === 0) {
    return (
      <p className="border-t border-gold/15 pt-10 text-[0.95rem] leading-[1.8] text-foreground/60">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 border-t border-gold/15 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
      {list.map((post) => (
        <AnalysisCard key={post.id} post={post} />
      ))}
    </div>
  );
}

/* ---------- HOMEPAGE SECTION ---------- */
export function DeskSection({ posts }: { posts: SubstackPost[] }) {
  const latest = latestPosts(posts, 3);

  return (
    <section
      id="desk"
      className="border-y border-gold/15 bg-navy-deep/70"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[700px]">
            <h2 className="font-serif text-3xl leading-[1.2] text-gold sm:text-4xl lg:text-[2.5rem]">
              From the GeoNexus360 Desk
            </h2>
            <p className="mt-3 font-display text-[10px] uppercase tracking-[0.28em] text-gold-bright/80">
              Latest analysis, explainers &amp; perspectives
            </p>
            <p className="mt-4 text-base leading-[1.8] text-foreground/75 sm:text-[1.05rem]">
              Long-form analysis, context and perspectives on the forces shaping our world.
            </p>
          </div>
          <Link
            to="/analysis"
            className="hidden items-center gap-2 whitespace-nowrap pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-bright lg:inline-flex"
          >
            Analysis Archive <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-10 sm:mt-12">
          <AnalysisGrid posts={latest} />
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={SUBSTACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-bright"
          >
            Read more analysis on Substack <ArrowUpRight size={14} />
          </a>
          <Link
            to="/analysis"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/55 transition-colors hover:text-gold lg:hidden"
          >
            Analysis Archive <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
