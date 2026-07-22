import { Link } from "@tanstack/react-router";
import { Play, ArrowRight, Youtube, Instagram, Mail } from "lucide-react";
import heroEarth from "@/assets/hero-earth.jpg";
import featuredShortImg from "@/assets/featured-short.jpg";
import { developments, topics, shorts, YOUTUBE_URL, INSTAGRAM_URL, EMAIL } from "./data";
import { formatDuration, type YouTubeShort } from "@/lib/youtube.functions";

/* ---------- HERO ---------- */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Realistic Earth as hero backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={heroEarth}
          alt="Illuminated Earth showing Asia, Europe and Indo-Pacific trade routes"
          width={1280}
          height={1280}
          className="absolute right-[-15%] top-1/2 h-[130%] w-auto -translate-y-1/2 max-w-none opacity-90 lg:right-[-8%] lg:h-[120%] animate-float"
          style={{ filter: "drop-shadow(0 0 120px oklch(0.55 0.18 55 / 0.35))" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.16_0.06_260)] via-[oklch(0.16_0.06_260_/_0.85)] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.16_0.06_260_/_0.6)] via-transparent to-[oklch(0.16_0.06_260)]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, white, transparent), radial-gradient(1px 1px at 70% 60%, white, transparent), radial-gradient(1px 1px at 40% 80%, white, transparent), radial-gradient(1px 1px at 85% 20%, white, transparent), radial-gradient(1px 1px at 10% 70%, white, transparent)",
          backgroundSize: "400px 400px",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 lg:grid-cols-12 lg:px-10 lg:py-40">
        <div className="animate-fade-up lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-navy bg-navy-surface/60 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-gold-bright">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.72_0.2_55)] animate-pulse" />
            Independent · Data-Driven · Visual
          </div>
          <h1 className="mt-6 font-serif leading-[1.02] tracking-tight text-[2.9rem] sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem]">
            <span className="text-gold">Understanding</span>{" "}
            <span className="gradient-gold-text">Global Power,</span>{" "}
            <br className="hidden sm:block" />
            <span className="text-gold">Economics</span>{" "}
            <span className="text-foreground/90">&</span>{" "}
            <span className="gradient-gold-text">Strategy</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-foreground/80 lg:text-lg">
            GeoNexus360 creates concise, data-driven YouTube Shorts explaining
            geopolitics, international relations, defence, global trade, energy
            security, critical minerals, semiconductors and India's strategic
            interests.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[oklch(0.82_0.15_85_/_0.55)] bg-gradient-to-b from-[oklch(0.9_0.16_88)] via-[oklch(0.82_0.15_85)] to-[oklch(0.62_0.13_70)] px-7 py-3.5 text-sm font-semibold text-[oklch(0.16_0.06_260)] shadow-[0_15px_45px_-15px_oklch(0.82_0.15_85_/_0.7)] transition-all hover:brightness-110 hover:scale-[1.04]"
            >
              <Play size={16} fill="currentColor" /> Watch on YouTube
            </a>
            <Link
              to="/topics"
              className="group inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.15_85_/_0.5)] bg-transparent px-7 py-3.5 text-sm font-semibold text-gold-bright transition-all hover:border-[oklch(0.72_0.2_55)] hover:text-[oklch(0.72_0.2_55)] hover:bg-[oklch(0.72_0.2_55_/_0.08)]"
            >
              Explore Topics <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-navy pt-6">
            <Stat label="Topics" value="14+" />
            <Stat label="Shorts / Month" value="Daily" />
            <Stat label="Regions" value="Global" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-serif text-2xl text-gold-bright">{value}</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-foreground/50">{label}</div>
    </div>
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