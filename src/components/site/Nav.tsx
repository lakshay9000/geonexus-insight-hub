import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { breakingNews } from "./data";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/videos", label: "YouTube Shorts" },
  { to: "/global-developments", label: "Global Developments" },
  { to: "/topics", label: "Topics" },
  { to: "/countries", label: "Countries" },
  { to: "/maps", label: "Maps" },
  { to: "/resources", label: "Resources" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-700 ${
        scrolled
          ? "border-[oklch(0.762_0.128_86_/_0.22)] bg-[oklch(0.135_0.022_265_/_0.72)] backdrop-blur-2xl shadow-[0_18px_50px_-30px_oklch(0_0_0_/_0.9)]"
          : "border-transparent bg-[oklch(0.135_0.022_265_/_0.35)] backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-3.5 lg:px-10">
        <Link
          to="/"
          className="flex items-center gap-4 group shrink-0"
          onClick={() => setOpen(false)}
          aria-label="GeoNexus360 home"
        >
          <Logo className="h-[3.3rem] w-[3.3rem] shrink-0 transition-transform duration-500 group-hover:rotate-12" />
          <span className="flex flex-col leading-none">
            <span
              className="font-anton whitespace-nowrap uppercase text-gold text-[1.1rem] sm:text-[1.35rem] md:text-[1.5rem] lg:text-[1.7rem] tracking-[6px] lg:tracking-[8px]"
              style={{ textShadow: "none", WebkitFontSmoothing: "antialiased", textRendering: "geometricPrecision" }}
            >
              GEONEXUS360
            </span>
            <span className="mt-2 hidden sm:block font-serif italic text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-foreground/55">
              Making Sense of World Headlines
            </span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-2">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative px-3.5 py-2 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white/70 whitespace-nowrap transition-colors duration-500 ease-out hover:text-gold after:absolute after:bottom-1 after:left-3.5 after:right-3.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold/60 after:transition-transform after:duration-500 hover:after:scale-x-100"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://youtube.com/@geonexus360"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.15_85_/_0.6)] bg-gradient-to-b from-[oklch(0.88_0.16_88)] to-[oklch(0.68_0.14_75)] px-4 py-2 text-xs font-semibold text-[oklch(0.16_0.06_260)] shadow-[0_10px_30px_-10px_oklch(0.82_0.15_85_/_0.7)] transition-all hover:brightness-110 hover:scale-105"
          >
            <span className="text-[10px]">▶</span> Subscribe
          </a>
        </nav>

        <button
          className="xl:hidden text-gold p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-navy bg-navy-deep/95 backdrop-blur-xl">
          <div className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-foreground/90 border-b border-navy/60 last:border-0 hover:text-[oklch(0.72_0.2_55)]"
                activeProps={{ className: "text-gold" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Breaking news ticker — Bloomberg terminal style */}
      <div className="border-t border-[oklch(0.762_0.128_86_/_0.14)] bg-[oklch(0.105_0.018_265_/_0.9)] backdrop-blur">
        <div className="mx-auto flex max-w-[100vw] items-center gap-4 overflow-hidden px-5 py-[3px]">
          <span className="flex shrink-0 items-center gap-1.5 border-r border-[oklch(0.762_0.128_86_/_0.22)] pr-4 text-[9px] font-semibold uppercase tracking-[0.34em] text-[oklch(0.65_0.24_25)]">
            <span className="h-1 w-1 animate-pulse rounded-full bg-[oklch(0.65_0.24_25)]" /> Breaking
          </span>
          <div className="relative flex-1 overflow-hidden">
            <div className="flex animate-ticker gap-16 whitespace-nowrap text-[10.5px] tracking-[0.02em] text-white/65">
              {[...breakingNews, ...breakingNews].map((d, i) => (
                <span key={i} className="flex items-center gap-2.5">
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-gold">{d.category}</span>
                  <span className="text-white/25">/</span>
                  <span>{d.title}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}