import { Link } from "@tanstack/react-router";
import { Play, ArrowRight, Youtube, Instagram, Mail } from "lucide-react";
import heroEarth from "@/assets/hero-earth.jpg";
import featuredShortImg from "@/assets/featured-short.jpg";
import { developments, topics, shorts, YOUTUBE_URL, INSTAGRAM_URL, EMAIL } from "./data";
import { formatDuration, type YouTubeShort } from "@/lib/youtube.functions";

/* ---------- HERO ---------- */
export function Hero() {
  return (
    <section className="relative flex min-h-[94vh] items-center overflow-hidden">
      {/* Layer 1 — deep navy-black gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_76%_52%,oklch(0.235_0.058_265_/_0.92),transparent_62%),linear-gradient(180deg,oklch(0.14_0.024_265),oklch(0.085_0.014_265)_70%,oklch(0.06_0.01_265))]" />
      {/* Layer 1b — subtle vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_50%,transparent_45%,oklch(0.04_0.008_265_/_0.55)_100%)]" />
      {/* Layer 2 — extremely subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(120% 80% at 50% 40%, black, transparent 75%)",
        }}
      />
      {/* Layer 3 — stars */}
      <div
        className="pointer-events-none absolute inset-0 animate-drift opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, white, transparent), radial-gradient(1px 1px at 70% 60%, white, transparent), radial-gradient(1px 1px at 40% 80%, white, transparent), radial-gradient(1.2px 1.2px at 85% 20%, white, transparent), radial-gradient(1px 1px at 10% 70%, white, transparent)",
          backgroundSize: "420px 420px",
        }}
      />

      {/* Earth — lower-right on desktop, behind content on mobile */}
      <div className="pointer-events-none absolute inset-y-0 right-0 flex w-full items-center justify-center lg:w-[58%] lg:translate-x-[6%] lg:translate-y-[12%] lg:justify-end">
        <div className="relative aspect-square w-[150%] max-w-none opacity-[0.2] sm:w-[124%] lg:w-[132%] lg:opacity-100">
          {/* atmospheric blue glow */}
          <div className="absolute inset-[6%] animate-breathe rounded-full bg-[radial-gradient(circle,oklch(0.55_0.24_265_/_0.42),transparent_66%)] blur-3xl" />
          <img
            src={heroEarth}
            alt="Illuminated Earth showing Asia, Europe and Indo-Pacific trade routes"
            width={1280}
            height={1280}
            className="animate-rotate-slow relative h-full w-full rounded-full object-cover"
            style={{ filter: "drop-shadow(0 0 170px oklch(0.55 0.24 265 / 0.42))" }}
          />
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,transparent_45%,oklch(0.135_0.022_265_/_0.85)_78%)]" />
        </div>
      </div>
      {/* readability veil */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,oklch(0.115_0.02_265_/_0.96)_0%,oklch(0.115_0.02_265_/_0.78)_46%,transparent_86%)]" />

      <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-20 px-6 py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:px-10 lg:py-40">
        <div className="flex flex-col items-start text-left">
          <h1
            className="animate-fade-up max-w-[16ch] bg-gradient-to-br from-[oklch(0.92_0.11_92)] via-[oklch(0.79_0.14_86)] to-[oklch(0.6_0.11_74)] bg-clip-text font-serif italic font-medium text-transparent leading-[1.16] tracking-[-0.01em] text-[2.35rem] sm:text-[3rem] lg:text-[3.6rem] xl:text-[4.05rem]"
            style={{ animationDelay: "120ms" }}
          >
            Making Sense of World Headlines
          </h1>
          <p
            className="animate-fade-up mt-9 max-w-[600px] text-[1.25rem] leading-[1.8] text-white/85"
            style={{ animationDelay: "280ms" }}
          >
            GeoNexus360 decodes the history, politics and geopolitics behind the headlines —
            turning complex global affairs into concise, educational insights.
          </p>
          <p
            className="animate-fade-up mt-5 max-w-[560px] text-[1.0625rem] leading-[1.8] text-white/65"
            style={{ animationDelay: "340ms" }}
          >
            We explore geopolitics, international relations, diplomacy, defence, economics, trade,
            technology, political ideas and the forces shaping our world.
          </p>

          <div
            className="animate-fade-up mt-16 flex w-full flex-col gap-5 sm:w-auto sm:flex-row sm:items-center sm:gap-8"
            style={{ animationDelay: "400ms" }}
          >
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[oklch(0.762_0.128_86_/_0.6)] bg-gradient-to-b from-[oklch(0.86_0.15_90)] via-[oklch(0.762_0.128_86)] to-[oklch(0.6_0.11_75)] px-9 py-4 text-sm font-semibold tracking-wide text-[oklch(0.135_0.022_265)] shadow-[0_18px_50px_-18px_oklch(0.762_0.128_86_/_0.75)] transition-all duration-700 ease-out hover:-translate-y-0.5 hover:brightness-[1.06] sm:w-auto"
            >
              <Play size={15} fill="currentColor" /> Watch on YouTube
            </a>
            <Link
              to="/geopolitics"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[oklch(0.762_0.128_86_/_0.5)] bg-transparent px-9 py-4 text-sm font-semibold tracking-wide text-gold transition-all duration-700 ease-out hover:-translate-y-0.5 hover:border-gold hover:bg-[oklch(0.762_0.128_86_/_0.07)] sm:w-auto"
            >
              Explore Geopolitics <ArrowRight size={15} className="transition-transform duration-700 group-hover:translate-x-1" />

            </Link>
          </div>
        </div>
        <div className="hidden lg:block" aria-hidden />
      </div>
    </section>
  );
}

/* ---------- CREDIBILITY STRIP ---------- */
export function CredibilityStrip() {
  const stats = [
    { value: "110+", label: "Educational Explainers" },
    { value: "120+", label: "Countries Covered" },
    { value: "Daily", label: "Global Headlines" },
    { value: "Data-Driven", label: "Independent Analysis" },
  ];
  return (
    <section className="border-y border-[oklch(0.762_0.128_86_/_0.14)] bg-[oklch(0.105_0.018_265_/_0.6)]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-px px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-10 lg:py-20">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="animate-fade-up flex flex-col items-start border border-[oklch(0.762_0.128_86_/_0.14)] bg-[oklch(0.135_0.022_265_/_0.5)] px-7 py-9 transition-colors duration-700 hover:border-[oklch(0.762_0.128_86_/_0.35)]"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <div className="font-serif text-[2rem] leading-none text-gold lg:text-[2.35rem]">{s.value}</div>
            <div className="mt-4 text-[10.5px] uppercase tracking-[0.32em] text-white/55">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FEATURED SHORT ---------- */
export function FeaturedShort({ short }: { short?: YouTubeShort }) {
  const fallback = {
    title: "Why the Strait of Hormuz Still Runs the World Economy",
    description:
      "Roughly a fifth of the world's oil sails through a 33-kilometre-wide chokepoint. In sixty seconds, we unpack why the Strait of Hormuz remains the single most consequential piece of water on the planet — and what shifting alliances in the Gulf mean for prices, sanctions and India's energy security.",
    url: YOUTUBE_URL,
    thumbnail: featuredShortImg,
    duration: "PT1M4S",
    tag: "Energy · Chokepoints",
  };
  const item = short
    ? {
        title: short.title,
        description: short.description,
        url: short.url,
        thumbnail: short.thumbnail,
        duration: formatDuration(short.duration),
        tag: "YouTube Shorts",
      }
    : fallback;

  return (
    <section className="relative overflow-hidden border-y border-navy bg-navy-surface/20">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader
          eyebrow="Featured YouTube Short"
          title="This week's must-watch explainer."
          description="Our latest one-minute breakdown of a strategic development shaping the world right now."
        />
        <div className="grid gap-10 lg:grid-cols-5 lg:items-center">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative col-span-3 block overflow-hidden rounded-xl border border-navy shadow-gold-glow"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={item.thumbnail}
                alt={`${item.title} — GeoNexus360 YouTube Short`}
                loading="lazy"
                width={1600}
                height={912}
                className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.06_260)] via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[oklch(0.55_0.24_25)] shadow-[0_20px_50px_oklch(0.55_0.24_25_/_0.6)] transition-all group-hover:scale-110 group-hover:bg-[oklch(0.6_0.26_25)]">
                  <Play size={30} fill="currentColor" className="translate-x-0.5 text-white" />
                </div>
              </div>
              <span className="absolute left-5 top-5 rounded-full border border-[oklch(0.82_0.15_85_/_0.4)] bg-[oklch(0.16_0.06_260_/_0.8)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-bright backdrop-blur">
                {item.tag}
              </span>
              <span className="absolute right-5 top-5 rounded bg-[oklch(0.55_0.24_25)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                New · {item.duration}
              </span>
            </div>
          </a>
          <div className="col-span-2 animate-fade-up">
            <div className="text-[10px] uppercase tracking-[0.4em] text-gold-bright">Featured Short</div>
            <h3 className="mt-4 font-serif text-3xl leading-tight text-gold lg:text-4xl">
              {item.title}
            </h3>
            <p className="mt-5 line-clamp-6 text-base leading-relaxed text-foreground/75">
              {item.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[oklch(0.82_0.15_85_/_0.55)] bg-gradient-to-b from-[oklch(0.9_0.16_88)] via-[oklch(0.82_0.15_85)] to-[oklch(0.62_0.13_70)] px-6 py-3 text-sm font-semibold text-[oklch(0.16_0.06_260)] shadow-[0_15px_45px_-15px_oklch(0.82_0.15_85_/_0.7)] transition-all hover:brightness-110 hover:scale-[1.04]"
              >
                <Play size={14} fill="currentColor" /> Watch the Short
              </a>
              <Link to="/videos" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold hover:text-[oklch(0.72_0.2_55)]">
                All Shorts <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION HEADER ---------- */
export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 flex flex-col items-start gap-4 lg:mb-16">
      <div className="flex items-center gap-3">
        <span className="h-px w-10 bg-gold" />
        <span className="font-display text-[11px] uppercase tracking-[0.4em] text-gold-bright">
          {eyebrow}
        </span>
      </div>
      <h2 className="max-w-3xl font-serif text-3xl leading-tight text-gold sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base text-foreground/70">{description}</p>
      )}
    </div>
  );
}

/* ---------- DEVELOPMENTS ---------- */
export function DevelopmentsGrid({ limit, shorts }: { limit?: number; shorts?: YouTubeShort[] }) {
  const items = limit ? developments.slice(0, limit) : developments;
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((d, i) => {
        const relatedShort = shorts?.[i];
        return (
          <article
            key={d.title}
            className="group hover-lift relative flex flex-col overflow-hidden rounded-lg border border-navy bg-navy-surface/60 hover:border-[oklch(0.72_0.2_55_/_0.6)] hover:shadow-gold-glow"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={d.image}
                alt={d.title}
                loading="lazy"
                width={1200}
                height={800}
                className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.06_260)] via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full border border-[oklch(0.82_0.15_85_/_0.4)] bg-[oklch(0.16_0.06_260_/_0.8)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-bright backdrop-blur">
                {d.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-serif text-xl leading-snug text-gold transition-colors group-hover:text-[oklch(0.72_0.2_55)]">
                {d.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/70">
                {d.summary}
              </p>
              <a
                href={relatedShort?.url ?? YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright transition-colors hover:text-[oklch(0.72_0.2_55)]"
              >
                <Play size={12} fill="currentColor" /> Watch Related Short
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ---------- SHORTS ---------- */
export function ShortsGrid({ items }: { items?: YouTubeShort[] }) {
  const gradients = [
    "from-[oklch(0.32_0.12_260)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.35_0.15_40)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.4_0.12_180)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.38_0.14_20)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.36_0.13_290)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.4_0.16_65)] to-[oklch(0.22_0.06_260)]",
  ];

  const displayItems = items ?? shorts;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {displayItems.map((s, i) => {
        const isReal = "id" in s;
        const url = isReal ? (s as YouTubeShort).url : YOUTUBE_URL;
        const title = s.title;
        const duration = isReal ? formatDuration((s as YouTubeShort).duration) : (s as { duration: string }).duration;
        const thumbnail = isReal ? (s as YouTubeShort).thumbnail : undefined;
        const tag = "tag" in s ? (s as { tag: string }).tag : "Shorts";

        return (
          <a
            key={title + i}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group hover-lift relative flex flex-col overflow-hidden rounded-lg border border-navy bg-navy-surface hover:border-[oklch(0.72_0.2_55_/_0.6)] hover:shadow-gold-glow"
          >
            <div
              className={`relative aspect-[9/16] max-h-[420px] overflow-hidden ${!thumbnail ? `bg-gradient-to-br ${gradients[i % gradients.length]}` : ""}`}
              style={
                thumbnail
                  ? {
                      backgroundImage: `url(${thumbnail})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }
                  : undefined
              }
            >
              {!thumbnail && (
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, oklch(0.9 0.17 90 / 0.4), transparent 50%)" }} />
              )}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-[oklch(0.16_0.06_260_/_0.7)] backdrop-blur transition-all group-hover:scale-110 group-hover:bg-[oklch(0.72_0.2_55)] group-hover:border-[oklch(0.72_0.2_55)]">
                  <Play size={22} fill="currentColor" className="text-gold group-hover:text-[oklch(0.16_0.06_260)] translate-x-0.5" />
                </div>
              </div>
              <div className="absolute right-3 top-3 rounded bg-[oklch(0.16_0.06_260_/_0.8)] px-2 py-1 text-[10px] font-semibold text-gold-bright backdrop-blur">
                {duration}
              </div>
              <div className="absolute left-3 top-3 rounded-full border border-[oklch(0.82_0.15_85_/_0.4)] bg-[oklch(0.16_0.06_260_/_0.7)] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-bright backdrop-blur">
                #{tag}
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-serif text-base leading-snug text-gold transition-colors group-hover:text-[oklch(0.72_0.2_55)]">
                {title}
              </h3>
              <div className="mt-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-foreground/50">
                <Youtube size={14} className="text-[oklch(0.72_0.2_55)]" /> YouTube Shorts
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}

/* ---------- TOPICS ---------- */
export function TopicsCloud() {
  return (
    <div className="flex flex-wrap gap-3">
      {topics.map((t, i) => (
        <button
          key={t}
          className="group relative overflow-hidden rounded-full border border-navy bg-navy-surface px-5 py-2.5 text-sm text-foreground/80 transition-all hover:border-[oklch(0.72_0.2_55)] hover:text-[oklch(0.72_0.2_55)] hover:-translate-y-0.5"
          style={{ animationDelay: `${i * 40}ms` }}
        >
          <span className="relative z-10">{t}</span>
          <span className="absolute inset-0 bg-gradient-to-r from-[oklch(0.82_0.15_85_/_0.08)] to-[oklch(0.72_0.2_55_/_0.08)] opacity-0 transition-opacity group-hover:opacity-100" />
        </button>
      ))}
    </div>
  );
}

/* ---------- ABOUT SUMMARY ---------- */
export function AboutSummary() {
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
      <div>
        <SectionHeader
          eyebrow="About GeoNexus360"
          title="Complex geopolitics, made visual and concise."
        />
        <div className="space-y-5 text-base leading-relaxed text-foreground/75">
          <p>
            GeoNexus360 is an independent digital media platform that translates
            the most consequential geopolitical, economic and strategic shifts of
            our time into short, visual, data-driven explainers.
          </p>
          <p>
            From semiconductor supply chains to naval posturing in the
            Indo-Pacific, from rare earths to sovereign AI compute — we cut
            through the noise so decision-makers, students and curious minds can
            understand global power in minutes, not hours.
          </p>
          <p className="text-gold-bright">
            Concise. Rigorous. Visually uncompromising.
          </p>
        </div>
        <Link
          to="/about"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:text-[oklch(0.72_0.2_55)]"
        >
          Read the mission <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[
          { k: "Geopolitics", v: "Power shifts, alliances, conflict zones." },
          { k: "Defence", v: "Deterrence, doctrine, platforms." },
          { k: "Trade & Energy", v: "Flows, chokepoints, sanctions." },
          { k: "Tech & AI", v: "Chips, compute, sovereign stacks." },
        ].map((c) => (
          <div
            key={c.k}
            className="rounded-lg border border-navy bg-navy-surface/60 p-6 transition-all hover:border-[oklch(0.72_0.2_55_/_0.5)] hover:-translate-y-1"
          >
            <div className="font-display text-xs uppercase tracking-[0.3em] text-gold-bright">
              {c.k}
            </div>
            <p className="mt-3 text-sm text-foreground/70">{c.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- CONTACT ---------- */
export function ContactBlock() {
  const items = [
    { icon: <Youtube size={20} />, label: "YouTube", value: "@GeoNexus360", href: YOUTUBE_URL },
    { icon: <Instagram size={20} />, label: "Instagram", value: "@geonexus360", href: INSTAGRAM_URL },
    { icon: <Mail size={20} />, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((i) => (
        <a
          key={i.label}
          href={i.href}
          target={i.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-lg border border-navy bg-navy-surface/60 p-6 transition-all hover:border-[oklch(0.72_0.2_55)] hover:-translate-y-1 hover:shadow-gold-glow"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-navy bg-navy-deep text-gold transition-colors group-hover:text-[oklch(0.72_0.2_55)] group-hover:border-[oklch(0.72_0.2_55)]">
            {i.icon}
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/50">{i.label}</div>
            <div className="mt-1 font-serif text-lg text-gold group-hover:text-[oklch(0.72_0.2_55)]">
              {i.value}
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
/* ---------- EDITORIAL GRID (text-led explainer cards) ---------- */
export function EditorialGrid({
  items,
  limit,
}: {
  items: readonly { category: string; title: string; summary: string }[];
  limit?: number;
}) {
  const list = limit ? items.slice(0, limit) : items;
  return (
    <div className="grid gap-px border-t border-[oklch(0.762_0.128_86_/_0.14)] sm:grid-cols-2 lg:grid-cols-3">
      {list.map((it) => (
        <article
          key={it.title}
          className="group flex flex-col border-b border-r border-[oklch(0.762_0.128_86_/_0.14)] px-7 py-9 transition-colors duration-500 hover:bg-[oklch(0.762_0.128_86_/_0.04)]"
        >
          <div className="font-display text-[10px] uppercase tracking-[0.34em] text-gold-bright/80">
            {it.category}
          </div>
          <h3 className="mt-4 font-serif text-[1.45rem] leading-snug text-gold transition-colors duration-500 group-hover:text-[oklch(0.72_0.2_55)]">
            {it.title}
          </h3>
          <p className="mt-4 text-[0.95rem] leading-[1.75] text-foreground/70">{it.summary}</p>
        </article>
      ))}
    </div>
  );
}

/* ---------- WATCH CTA ---------- */
export function WatchCTA() {
  return (
    <section className="border-y border-[oklch(0.762_0.128_86_/_0.16)] bg-[oklch(0.105_0.018_265_/_0.7)]">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center px-6 py-24 text-center lg:py-32">
        <div className="font-display text-[10px] uppercase tracking-[0.4em] text-gold-bright/80">
          Watch GeoNexus360
        </div>
        <h2 className="mt-6 max-w-[22ch] font-serif text-3xl leading-[1.2] text-gold sm:text-4xl lg:text-[2.9rem]">
          Global affairs, explained in a minute.
        </h2>
        <p className="mt-6 max-w-[560px] text-[1.05rem] leading-[1.8] text-white/75">
          New explainers on geopolitics, history and political ideas every week. Subscribe on
          YouTube, or browse the complete Shorts archive.
        </p>
        <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:gap-7">
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-[oklch(0.762_0.128_86_/_0.6)] bg-gradient-to-b from-[oklch(0.86_0.15_90)] via-[oklch(0.762_0.128_86)] to-[oklch(0.6_0.11_75)] px-9 py-4 text-sm font-semibold tracking-wide text-[oklch(0.135_0.022_265)] shadow-[0_18px_50px_-18px_oklch(0.762_0.128_86_/_0.7)] transition-all duration-700 hover:-translate-y-0.5 hover:brightness-[1.06]"
          >
            <Play size={15} fill="currentColor" /> Subscribe on YouTube
          </a>
          <Link
            to="/videos"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:text-[oklch(0.72_0.2_55)]"
          >
            Full Shorts Archive <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
