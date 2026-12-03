/* التواصل — جملة كبيرة + بريد ضخم + أزرار مجتمعية مغناطيسية */
import { Mail } from "lucide-react";
import { portfolio, type SectionConfig } from "../config/portfolio.config";
import BrandIcon from "../components/BrandIcon";
import Magnetic from "../components/Magnetic";
import SectionShell from "../components/SectionShell";
import { MaskText, Reveal } from "../components/Reveal";

interface ContactProps {
  section: SectionConfig;
  index: number;
}

export default function Contact({ section, index }: ContactProps) {
  const c = portfolio.contact;
  const p = portfolio.profile;

  return (
    <SectionShell section={section} index={index}>
      <div className="relative">
        <h3
          className="font-display font-bold leading-[1.05] tracking-tight"
          style={{ fontSize: "var(--fs-section)" }}
        >
          <MaskText text={c.line} />
        </h3>

        <Reveal delay={0.15}>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-dim">
            {c.sub}
          </p>
        </Reveal>

        <Reveal delay={0.25} className="mt-12">
          <a
            href={`mailto:${p.email}`}
            data-cursor
            className="group inline-flex flex-wrap items-center gap-4 font-display text-2xl font-semibold tracking-tight md:text-4xl"
          >
            <span className="relative">
              {p.email}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-full border border-line text-primary transition-all duration-500 group-hover:rotate-12 group-hover:border-primary/60 group-hover:shadow-[0_0_24px_-6px_var(--glow-blue)]">
              <Mail className="h-4.5 w-4.5" />
            </span>
          </a>
        </Reveal>

        <Reveal delay={0.35} className="mt-12 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a
              href={`https://wa.me/${p.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="glow-accent flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-canvas transition-colors hover:brightness-110"
            >
              <BrandIcon id="whatsapp" className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </Magnetic>

          {p.socials
            .filter((s) => s.id !== "whatsapp")
            .map((s) => (
              <Magnetic key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-full border border-line px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-primary/60 hover:bg-primary/5"
                >
                  <BrandIcon id={s.id} className="h-3.5 w-3.5" />
                  {s.label}
                </a>
              </Magnetic>
            ))}
        </Reveal>

        <Reveal
          delay={0.45}
          className="mt-14 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-dim"
        >
          <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent" />
          {c.ctaNote}
        </Reveal>
      </div>
    </SectionShell>
  );
}
