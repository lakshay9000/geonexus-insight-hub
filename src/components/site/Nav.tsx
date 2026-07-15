import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/videos", label: "Videos" },
  { to: "/global-developments", label: "Global Developments" },
  { to: "/topics", label: "Topics" },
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
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <Logo className="h-11 w-11 transition-transform duration-500 group-hover:rotate-12" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-widest text-gold">GEONEXUS</span>
            <span className="font-display text-[10px] tracking-[0.4em] text-gold-bright/80">360°</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-[oklch(0.72_0.2_55)]"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://www.youtube.com/@GeoNexus360"
            target="_blank"
            rel="noreferrer"
            className="ml-3 inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.15_85_/_0.4)] bg-gradient-to-r from-[oklch(0.82_0.15_85_/_0.15)] to-[oklch(0.72_0.2_55_/_0.15)] px-4 py-2 text-sm font-semibold text-gold-bright transition-all hover:from-[oklch(0.82_0.15_85_/_0.3)] hover:to-[oklch(0.72_0.2_55_/_0.3)] hover:border-[oklch(0.72_0.2_55)]"
          >
            <span className="text-xs">▶</span> Subscribe
          </a>
        </nav>

        <button
          className="lg:hidden text-gold p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-navy bg-navy-deep/95 backdrop-blur-xl">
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
    </header>
  );
}