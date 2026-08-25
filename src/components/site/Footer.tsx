import { Link } from "@tanstack/react-router";
import { Youtube, Instagram, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { EMAIL } from "./data";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-navy bg-navy-deep">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[oklch(0.82_0.15_85_/_0.6)] to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-4">
            <Logo className="h-14 w-14" />
            <div>
              <div
                className="font-anton text-[1.45rem] uppercase tracking-[7px] text-gold whitespace-nowrap"
                style={{ textShadow: "none", textRendering: "geometricPrecision" }}
              >
                GEONEXUS360
              </div>
              <div className="mt-2 font-serif italic text-[11px] tracking-[0.3em] uppercase text-foreground/55">
                Understanding Global Power
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-foreground/70">
            An independent digital media platform decoding geopolitics, defence,
            global trade, energy security and India's strategic interests through
            concise, data-driven visual storytelling.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <SocialIcon href="https://youtube.com/@geonexus360" label="YouTube">
              <Youtube size={18} />
            </SocialIcon>
            <SocialIcon href="https://www.instagram.com/geonexus360" label="Instagram">
              <Instagram size={18} />
            </SocialIcon>
            <SocialIcon href={`mailto:${EMAIL}`} label="Email">
              <Mail size={18} />
            </SocialIcon>
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm uppercase tracking-[0.25em] text-gold">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { to: "/", label: "Home" },
              { to: "/world", label: "World" },
              { to: "/geopolitics", label: "Geopolitics" },
              { to: "/history", label: "History" },
              { to: "/politics-ideas", label: "Politics & Ideas" },
              { to: "/countries", label: "Countries" },
              { to: "/resources", label: "Resources" },
              { to: "/about", label: "About" },
              { to: "/analysis", label: "Analysis" },
              { to: "/videos", label: "YouTube Shorts Archive" },

              { to: "/topics", label: "Topics" },
              { to: "/contact", label: "Contact" },

            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-foreground/70 transition-colors hover:text-[oklch(0.72_0.2_55)]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm uppercase tracking-[0.25em] text-gold">Legal</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/privacy" className="text-foreground/70 hover:text-[oklch(0.72_0.2_55)]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/disclaimer" className="text-foreground/70 hover:text-[oklch(0.72_0.2_55)]">
                Disclaimer
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-foreground/70 hover:text-[oklch(0.72_0.2_55)]">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-foreground/50 lg:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} GeoNexus360. All rights reserved.</p>
          <p className="tracking-widest uppercase">Understanding Global Power</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-navy bg-navy-surface text-gold transition-all hover:border-[oklch(0.72_0.2_55)] hover:text-[oklch(0.72_0.2_55)] hover:scale-110"
    >
      {children}
    </a>
  );
}