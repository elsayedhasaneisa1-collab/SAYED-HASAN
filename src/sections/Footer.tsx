/* الفوتر — روابط، سوشيال، وقت محلي، وعودة للأعلى */
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio } from "../config/portfolio.config";
import { scrollToSection, scrollToTop } from "../lib/lenis";
import BrandIcon from "../components/BrandIcon";

export default function Footer() {
  const f = portfolio.footer;
  const p = portfolio.profile;
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
    setTime(fmt());
    const t = window.setInterval(() => setTime(fmt()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  const navLinks = portfolio.sections.filter((s) => s.enabled);

  return (
    <footer className="themed relative border-t border-line px-6 py-14 md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={p.logo}
                alt="SH"
                className="h-11 w-11 rounded-full border border-line"
              />
              <div>
                <div className="font-display text-lg font-semibold tracking-tight">
                  {p.fullName}
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.25em] text-dim">
                  {f.tagline}
                </div>
              </div>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-2.5">
            {navLinks.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollToSection(s.id, 76)}
                className="text-left font-mono text-[11px] uppercase tracking-[0.22em] text-dim transition-colors hover:text-ink"
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="flex gap-3">
            {p.socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-dim transition-colors hover:border-primary/60 hover:text-ink"
              >
                <BrandIcon id={s.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-dim md:flex-row">
          <span>
            © {new Date().getFullYear()} {p.fullName} · {f.rights}
          </span>
          <span className="hidden md:block">
            {f.builtWith} — <span className="text-primary">{time} LT</span>
          </span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 transition-colors hover:text-ink"
          >
            {portfolio.ui.backToTop}
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
