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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-navy-deep/80 border-b border-navy"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
        <Link
          to="/"
          className="flex items-center gap-4 group shrink-0"
          onClick={() => setOpen(false)}
          aria-label="GeoNexus360 home"
        >
          <Logo className="h-[3.3rem] w-[3.3rem] shrink-0 transition-transform duration-500 group-hover:rotate-12" />
          <span
            className="flex flex-col leading-none"
            style={{ filter: "drop-shadow(0 0 18px oklch(0.82 0.15 85 / 0.35))" }}
          >
            <span className="font-display whitespace-nowrap text-gold text-lg sm:text-2xl md:text-[1.55rem] lg:text-[1.75rem] tracking-[0.18em]">
              GEONEXUS<span className="text-gold-bright">360</span>
            </span>
            <span className="mt-1.5 hidden sm:block font-serif italic text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-foreground/55">
              Making Sense of World Headlines
            </span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-0.5">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative px-2.5 py-2 text-[12.5px] font-medium text-foreground/80 whitespace-nowrap transition-colors hover:text-[oklch(0.72_0.2_55)]"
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

      {/* Breaking news ticker */}
      <div className="border-t border-navy/70 bg-navy-deep/70 backdrop-blur">
        <div className="mx-auto flex max-w-[100vw] items-center gap-4 overflow-hidden px-4 py-1.5">
          <span className="flex shrink-0 items-center gap-1.5 rounded-sm bg-[oklch(0.55_0.24_25)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" /> 🔴 Breaking
          </span>
          <div className="relative flex-1 overflow-hidden">
            <div className="flex animate-ticker gap-10 whitespace-nowrap text-[11.5px] text-foreground/80">
              {[...breakingNews, ...breakingNews].map((d, i) => (
                <span key={i} className="flex items-center gap-3">
                  <span className="text-[oklch(0.72_0.2_55)]">▸</span>
                  <span className="text-gold-bright font-semibold uppercase tracking-wider text-[10px]">{d.category}</span>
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