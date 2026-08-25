import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  SUBSTACK_URL,
  formatPostDate,
  type SubstackPost,
} from "@/lib/substack.functions";

/* ---------- SINGLE ARTICLE CARD ---------- */
export function AnalysisCard({ post }: { post: SubstackPost }) {
  return (
    <article className="group flex flex-col border-b border-r border-[oklch(0.762_0.128_86_/_0.14)]">
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full flex-col px-7 py-8 transition-colors duration-500 hover:bg-[oklch(0.762_0.128_86_/_0.04)]"
      >
        {post.image && (
          <div className="mb-6 overflow-hidden border border-[oklch(0.762_0.128_86_/_0.16)]">
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3 font-display text-[10px] uppercase tracking-[0.3em] text-gold-bright/80">
          <span>{post.category ?? "Analysis"}</span>
          {post.publishedAt && (
            <>
              <span className="text-gold/30">|</span>
              <span className="text-white/45 tracking-[0.2em]">
                {formatPostDate(post.publishedAt)}
              </span>
            </>
          )}
        </div>
        <h3 className="mt-4 font-serif text-[1.4rem] leading-snug text-gold transition-colors duration-500 group-hover:text-[oklch(0.72_0.2_55)]">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-4 text-[0.95rem] leading-[1.75] text-foreground/70">{post.excerpt}</p>
        )}
        <span className="mt-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold transition-colors group-hover:text-[oklch(0.72_0.2_55)]">
          Read Full Analysis <ArrowRight size={13} />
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
  const list = limit ? posts.slice(0, limit) : posts;

  if (list.length === 0) {
    return (
      <p className="border-t border-[oklch(0.762_0.128_86_/_0.14)] pt-10 text-[0.95rem] leading-[1.8] text-foreground/60">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="grid gap-px border-t border-[oklch(0.762_0.128_86_/_0.14)] sm:grid-cols-2 lg:grid-cols-3">
      {list.map((post) => (
        <AnalysisCard key={post.id} post={post} />
      ))}
    </div>
  );
}

/* ---------- HOMEPAGE SECTION ---------- */
export function DeskSection({ posts }: { posts: SubstackPost[] }) {
  return (
    <section
      id="desk"
      className="border-y border-[oklch(0.762_0.128_86_/_0.16)] bg-[oklch(0.105_0.018_265_/_0.7)]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <div className="font-display text-[10px] uppercase tracking-[0.4em] text-gold-bright/80">
              From the GeoNexus360 Desk
            </div>
            <h2 className="mt-6 font-serif text-3xl leading-[1.2] text-gold sm:text-4xl lg:text-[2.6rem]">
              Latest analysis, explainers &amp; perspectives
            </h2>
            <p className="mt-5 text-[1.05rem] leading-[1.8] text-white/75">
              Long-form analysis, context and perspectives on the forces shaping our world.
            </p>
          </div>
          <Link
            to="/analysis"
            className="hidden items-center gap-2 whitespace-nowrap pb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:text-[oklch(0.72_0.2_55)] lg:inline-flex"
          >
            Analysis Archive <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-14">
          <AnalysisGrid posts={posts} limit={3} />
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-8">
          <a
            href={SUBSTACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:text-[oklch(0.72_0.2_55)]"
          >
            Read more analysis on Substack <ArrowUpRight size={14} />
          </a>
          <Link
            to="/analysis"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/55 transition-colors hover:text-gold lg:hidden"
          >
            Analysis Archive <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
