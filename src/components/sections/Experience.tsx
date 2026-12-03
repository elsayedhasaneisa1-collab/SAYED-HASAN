import { cfg, getSection, getVisibleExperience } from '../../lib/portfolio';
import { MonoLabel, Reveal, SectionHeader } from '../ui';

export default function Experience() {
  const section = getSection('experience');
  const items = getVisibleExperience();

  return (
    <section id={section.id} className="section-shell">
      <div className="shell">
        <SectionHeader id={section.id} />
        <div className="grid gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="max-w-xs text-[0.95rem] leading-relaxed text-[var(--text-muted)]">{cfg.experience.note}</p>
            <div className="mt-10 hidden lg:block">
              <div className="hairline relative aspect-square w-full max-w-[260px] overflow-hidden rounded-full">
                <img src={cfg.assets.logo} alt="" className="logo-image h-full w-full object-cover opacity-70" loading="lazy" />
              </div>
            </div>
          </Reveal>

          <div className="relative pl-10 sm:pl-14">
            <span className="timeline-line" />
            <div className="space-y-10">
              {items.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.06}>
                  <div className="relative" data-scroll-fade>
                    <span className="timeline-node absolute -left-10 top-1 sm:-left-14" />
                    <div className="hairline group rounded-[var(--radius)] bg-[color-mix(in_srgb,var(--surface)_55%,transparent)] p-6 transition-colors duration-500 hover:border-[var(--primary)] md:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-[clamp(1.35rem,2.3vw,2rem)] font-semibold tracking-[-0.04em]">{item.role}</h3>
                          <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[var(--primary)]">{item.company}</p>
                        </div>
                        <div className="text-right">
                          <MonoLabel>{item.period}</MonoLabel>
                          <div className="mt-1 font-mono text-[0.6rem] text-[var(--text-faint)]">{item.location}</div>
                        </div>
                      </div>
                      <p className="mt-5 max-w-2xl text-[0.92rem] leading-relaxed text-[var(--text-muted)]">{item.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
