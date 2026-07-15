import { Link } from "@tanstack/react-router";
import { Play, ArrowRight, Youtube, Instagram, Mail } from "lucide-react";
import heroEarth from "@/assets/hero-earth.jpg";
import { developments, topics, shorts, YOUTUBE_URL, INSTAGRAM_URL, EMAIL } from "./data";

/* ---------- HERO ---------- */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 gradient-radial-hero" />
      {/* stars */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, white, transparent), radial-gradient(1px 1px at 70% 60%, white, transparent), radial-gradient(1px 1px at 40% 80%, white, transparent), radial-gradient(1px 1px at 85% 20%, white, transparent), radial-gradient(1px 1px at 10% 70%, white, transparent)",
          backgroundSize: "400px 400px",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-32">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-navy bg-navy-surface/60 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-gold-bright">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.72_0.2_55)] animate-pulse" />
            Independent · Data-Driven · Visual
          </div>
          <h1 className="mt-6 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            <span className="text-gold">Understanding</span>{" "}
            <span className="gradient-gold-text">Global Power,</span>{" "}
            <br className="hidden sm:block" />
            <span className="text-gold">Economics</span>{" "}
            <span className="text-foreground/90">&</span>{" "}
            <span className="gradient-gold-text">Strategy</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/75 lg:text-lg">
            GeoNexus360 creates concise, data-driven YouTube Shorts explaining
            geopolitics, international relations, defence, global trade, energy
            security, critical minerals, semiconductors and India's strategic
            interests.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.82_0.15_85)] to-[oklch(0.72_0.2_55)] px-6 py-3 text-sm font-semibold text-[oklch(0.16_0.06_260)] shadow-gold-glow transition-all hover:shadow-[0_20px_60px_-15px_oklch(0.72_0.2_55/0.7)] hover:scale-[1.03]"
            >
              <Play size={16} fill="currentColor" /> Watch on YouTube
            </a>
            <Link
              to="/topics"
              className="group inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.15_85_/_0.4)] bg-transparent px-6 py-3 text-sm font-semibold text-gold-bright transition-all hover:border-[oklch(0.72_0.2_55)] hover:text-[oklch(0.72_0.2_55)] hover:bg-[oklch(0.72_0.2_55_/_0.08)]"
            >
              Explore Topics <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-navy pt-6">
            <Stat label="Topics" value="14+" />
            <Stat label="Shorts / Month" value="Daily" />
            <Stat label="Regions" value="Global" />
          </div>
        </div>

        {/* Earth */}
        <div className="relative flex items-center justify-center animate-fade-up" style={{ animationDelay: "200ms" }}>
          <div className="relative aspect-square w-full max-w-[560px]">
            <div
              className="absolute inset-0 rounded-full blur-3xl opacity-60"
              style={{
                background:
                  "radial-gradient(circle at 55% 50%, oklch(0.72 0.2 55 / 0.55), transparent 60%)",
              }}
            />
            <div className="absolute inset-6 rounded-full border border-[oklch(0.82_0.15_85_/_0.15)]" />
            <div className="absolute inset-2 rounded-full border border-[oklch(0.82_0.15_85_/_0.08)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src={heroEarth}
                alt="Illuminated rotating Earth"
                width={1280}
                height={1280}
                className="animate-spin-slow rounded-full object-cover drop-shadow-[0_0_60px_oklch(0.72_0.2_55/0.35)]"
                style={{ width: "88%", height: "88%" }}
              />
            </div>
            {/* orbital dots */}
            <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: "40s" }}>
              <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[oklch(0.9_0.17_90)] shadow-[0_0_20px_oklch(0.9_0.17_90)]" />
            </div>
            <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: "80s", animationDirection: "reverse" }}>
              <div className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[oklch(0.72_0.2_55)] shadow-[0_0_16px_oklch(0.72_0.2_55)]" />
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="relative border-y border-navy bg-navy-surface/40 backdrop-blur">
        <div className="flex overflow-hidden py-3">
          <div className="flex shrink-0 animate-ticker gap-10 whitespace-nowrap px-6 text-xs uppercase tracking-[0.35em] text-foreground/50">
            {[...topics, ...topics].map((t, i) => (
              <span key={i} className="flex items-center gap-10">
                <span className="text-gold">◆</span> {t}
              </span>
            ))}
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
export function DevelopmentsGrid({ limit }: { limit?: number }) {
  const items = limit ? developments.slice(0, limit) : developments;
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((d) => (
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
            <span className="absolute left-4 top-4 rounded-full border border-[oklch(0.82_0.15_85_/_0.4)] bg-[oklch(0.16_0.06_260)/_0.8)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-bright backdrop-blur">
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
              href={YOUTUBE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright transition-colors hover:text-[oklch(0.72_0.2_55)]"
            >
              <Play size={12} fill="currentColor" /> Watch Related Short
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---------- SHORTS ---------- */
export function ShortsGrid() {
  const gradients = [
    "from-[oklch(0.32_0.12_260)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.35_0.15_40)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.4_0.12_180)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.38_0.14_20)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.36_0.13_290)] to-[oklch(0.22_0.06_260)]",
    "from-[oklch(0.4_0.16_65)] to-[oklch(0.22_0.06_260)]",
  ];
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {shorts.map((s, i) => (
        <a
          key={s.title}
          href={YOUTUBE_URL}
          target="_blank"
          rel="noreferrer"
          className="group hover-lift relative flex flex-col overflow-hidden rounded-lg border border-navy bg-navy-surface hover:border-[oklch(0.72_0.2_55_/_0.6)] hover:shadow-gold-glow"
        >
          <div className={`relative aspect-[9/16] max-h-[420px] overflow-hidden bg-gradient-to-br ${gradients[i % gradients.length]}`}>
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, oklch(0.9 0.17 90 / 0.4), transparent 50%)" }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-[oklch(0.16_0.06_260_/_0.7)] backdrop-blur transition-all group-hover:scale-110 group-hover:bg-[oklch(0.72_0.2_55)] group-hover:border-[oklch(0.72_0.2_55)]">
                <Play size={22} fill="currentColor" className="text-gold group-hover:text-[oklch(0.16_0.06_260)] translate-x-0.5" />
              </div>
            </div>
            <div className="absolute right-3 top-3 rounded bg-[oklch(0.16_0.06_260_/_0.8)] px-2 py-1 text-[10px] font-semibold text-gold-bright backdrop-blur">
              {s.duration}
            </div>
            <div className="absolute left-3 top-3 rounded-full border border-[oklch(0.82_0.15_85_/_0.4)] bg-[oklch(0.16_0.06_260_/_0.7)] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-bright backdrop-blur">
              #{s.tag}
            </div>
          </div>
          <div className="p-5">
            <h3 className="font-serif text-base leading-snug text-gold transition-colors group-hover:text-[oklch(0.72_0.2_55)]">
              {s.title}
            </h3>
            <div className="mt-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-foreground/50">
              <Youtube size={14} className="text-[oklch(0.72_0.2_55)]" /> YouTube Shorts
            </div>
          </div>
        </a>
      ))}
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
          rel="noreferrer"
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