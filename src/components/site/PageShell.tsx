import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-navy-deep text-foreground">
      <Nav />
      <main className="pt-32 lg:pt-36">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-navy">
      <div className="pointer-events-none absolute inset-0 gradient-radial-hero opacity-80" />
      <div className="relative mx-auto max-w-5xl px-6 py-24 lg:px-10 lg:py-32 text-center">
        <p className="font-display text-xs uppercase tracking-[0.4em] text-gold-bright/80 animate-fade-up">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-gold sm:text-5xl lg:text-6xl animate-fade-up" style={{ animationDelay: "80ms" }}>
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-foreground/75 lg:text-lg animate-fade-up" style={{ animationDelay: "160ms" }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}