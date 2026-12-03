import Scene3D from '../Scene3D';
import { Icon } from '../../lib/icons';
import { cfg, getSection, getVisibleSections, getVisibleStats } from '../../lib/portfolio';
import { MagneticButton, MonoLabel, Reveal, TextReveal } from '../ui';

export default function Home() {
  const section = getSection('home');
  const stats = getVisibleStats();
  const shapes = Array.from({ length: Math.max(2, Math.round(cfg.effects.density * 5)) }, (_, i) => i);

  return (
    <section id={section.id} className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-[var(--nav-height)]">
      <div className="site-grid absolute inset-0 -z-10 opacity-70" />
      <Scene3D />

      {/* floating geometric depth layers — count driven by config density */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {shapes.map((i) => (
          <span
            key={i}
            className="parallax-layer absolute block border border-[var(--border)]"
            data-depth={(i % 3) + 1}
            style={{
              width: `${8 + i * 3}px`,
              height: `${8 + i * 3}px`,
              left: `${12 + ((i * 23) % 78)}%`,
              top: `${16 + ((i * 31) % 68)}%`,
              borderRadius: i % 2 === 0 ? '50%' : '2px',
              transform: `rotate(${i * 24}deg)`,
              opacity: 0.35,
              boxShadow: i % 3 === 0 ? '0 0 24px var(--glow-blue)' : 'none',
            }}
          />
        ))}
        <span className="parallax-layer absolute right-[8%] top-[16%] h-[1px] w-[22vw] bg-[var(--border)]" data-depth="2" />
        <span className="parallax-layer absolute left-[4%] bottom-[22%] h-[1px] w-[16vw] bg-[var(--border)]" data-depth="3" />
      </div>

      <div className="shell relative z-10 w-full py-16 md:py-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 md:mb-12">
          <Reveal>
            <div className="eyebrow">
              <span>{cfg.hero.eyebrow}</span>
              <span className="eyebrow-dot" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-2.5 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              <span className="status-dot" />
              {cfg.hero.status}
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute right-[2%] top-[-6%] z-10 hidden w-[clamp(110px,13vw,190px)] md:block float-slow">
            <div className="relative aspect-square rounded-full border border-[var(--border)] p-2">
              <img src={cfg.assets.logo} alt={cfg.assets.logoAlt} className="logo-image h-full w-full rounded-full object-cover" loading="eager" />
              <span className="spin-slow absolute -inset-3 rounded-full border border-dashed border-[var(--accent-warm)]/30" />
            </div>
          </div>

          <h1 className="max-w-[15ch] font-display font-semibold uppercase leading-[0.86] tracking-[var(--display-tracking)]" style={{ fontSize: 'var(--hero-size)' }}>
            <TextReveal lines={cfg.hero.headlineLines} />
          </h1>
        </div>

        <div className="mt-9 grid gap-9 border-t border-[var(--border)] pt-8 md:mt-12 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <Reveal delay={0.35}>
            <div className="flex items-center gap-4">
              <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] sm:grid">
                <Icon name="Sparkles" size={17} className="text-[var(--primary)]" />
              </span>
              <div>
                <p className="font-display text-[1.15rem] font-semibold tracking-tight">{cfg.personal.fullName}</p>
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.15em] text-[var(--primary)]">{cfg.personal.role}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.45}>
            <p className="max-w-xl text-[0.98rem] leading-relaxed text-[var(--text-muted)]">{cfg.hero.subline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {cfg.hero.buttons.map((cta) => (
                <MagneticButton key={cta.label} cta={cta} />
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-[var(--border)] pt-7 md:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <Reveal delay={0.55} className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id}>
                <div className="font-display text-[1.7rem] font-semibold leading-none tracking-tight">{stat.value}</div>
                <div className="mt-2 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.12em] text-[var(--text-faint)]">{stat.label}</div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.62} className="flex items-center justify-between gap-8 lg:justify-end">
            <MonoLabel>{cfg.hero.coordinates}</MonoLabel>
            <button
              type="button"
              onClick={() => document.getElementById(getVisibleSections()[1]?.id ?? section.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-muted)]"
            >
              {cfg.hero.scrollLabel}
              <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] transition-all group-hover:border-[var(--primary)] group-hover:translate-y-1">
                <Icon name="ArrowDown" size={14} />
              </span>
            </button>
          </Reveal>
        </div>
      </div>

      <MonoLabel className="vertical-label absolute bottom-10 left-[calc(var(--container-padding)/2)] hidden translate-y-[-20%] xl:block">
        {cfg.hero.indexLabel}
      </MonoLabel>
    </section>
  );
}
