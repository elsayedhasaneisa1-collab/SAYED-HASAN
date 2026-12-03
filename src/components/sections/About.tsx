import { cfg, getSection, getVisibleSocials } from '../../lib/portfolio';
import { Icon } from '../../lib/icons';
import { MonoLabel, Reveal, SectionHeader } from '../ui';

export default function About() {
  const section = getSection('about');
  const socials = getVisibleSocials();
  const capabilities = cfg.about.capabilities;

  return (
    <section id={section.id} className="section-shell">
      <div className="shell">
        <SectionHeader id={section.id} />

        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="relative">
            <div className="relative mx-auto max-w-[440px]">
              <div className="corner-marks relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
                <img
                  src={cfg.assets.profile}
                  alt={cfg.assets.profileAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center grayscale-[35%] transition-all duration-700 hover:grayscale-0 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--bg)_75%,transparent)] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <MonoLabel className="text-white/70">{cfg.about.imageCaption}</MonoLabel>
                  <span className="font-display text-[0.8rem] italic text-white/80">{cfg.about.signature}</span>
                </div>
              </div>
              <div className="absolute -right-4 -top-5 hidden h-24 w-24 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] md:grid">
                <img src={cfg.assets.logo} alt="" className="h-full w-full rounded-full object-cover mix-blend-screen" loading="lazy" />
              </div>
              <span className="vertical-label absolute -left-8 top-0 hidden 2xl:block">
                <MonoLabel>{cfg.personal.location}</MonoLabel>
              </span>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal delay={0.08}>
              <blockquote className="font-display text-[clamp(1.6rem,3vw,2.9rem)] font-medium leading-[1.18] tracking-[-0.04em]">
                <span className="mr-2 text-[var(--primary)]">“</span>
                {cfg.about.quote}
                <span className="text-[var(--secondary)]">”</span>
              </blockquote>
            </Reveal>
            <div className="mt-9 space-y-5">
              {cfg.personal.about.map((paragraph, index) => (
                <Reveal key={index} delay={0.12 + index * 0.08}>
                  <p className="max-w-2xl text-[0.98rem] leading-relaxed text-[var(--text-muted)]">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3} className="mt-10">
              <MonoLabel>{cfg.about.capabilitiesLabel}</MonoLabel>
              <div className="mt-4 flex flex-wrap gap-2">
                {capabilities.map((capability) => (
                  <span key={capability} className="tag">{capability}</span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.38} className="mt-10 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-7">
              <a href={`mailto:${cfg.personal.email}`} className="btn btn-primary btn-small">
                <span>{cfg.contact.emailLabel}</span>
                <Icon name="ArrowUpRight" size={14} />
              </a>
              {socials.slice(0, 3).map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="tag"
                  aria-label={social.label}
                >
                  <Icon name={social.icon} size={13} />
                  {social.label}
                </a>
              ))}
            </Reveal>
          </div>
        </div>
      </div>

      <div className="fade-mask mt-20 overflow-hidden border-y border-[var(--border)] py-5">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {capabilities.map((capability) => (
                <span key={`${copy}-${capability}`} className="flex items-center gap-8 whitespace-nowrap px-8 font-display text-[clamp(1.3rem,3vw,2.6rem)] font-semibold uppercase tracking-[-0.04em] text-[var(--text-faint)]">
                  {capability}
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
