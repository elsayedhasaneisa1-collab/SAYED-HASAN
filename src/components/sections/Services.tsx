import { Icon } from '../../lib/icons';
import { cfg, getSection, getVisibleServices } from '../../lib/portfolio';
import { MonoLabel, Reveal, SectionHeader } from '../ui';

const pad = (value: number) => String(value).padStart(2, '0');

export default function Services() {
  const section = getSection('services');
  const services = getVisibleServices();

  return (
    <section id={section.id} className="section-shell">
      <div className="shell">
        <SectionHeader id={section.id} />
        <div className="grid gap-12 lg:grid-cols-[1fr_0.45fr] lg:gap-16">
          <div>
            {services.map((service, index) => (
              <Reveal key={service.id} delay={Math.min(index * 0.07, 0.25)}>
                <div className="service-row group py-7 pl-0 pr-2 transition-all duration-500 hover:pl-4" tabIndex={0}>
                  <div className="flex items-start gap-5 md:gap-8">
                    <MonoLabel className="mt-2 shrink-0 text-[var(--primary)]">{pad(index + 1)}</MonoLabel>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-display text-[clamp(1.7rem,3.6vw,3.4rem)] font-semibold leading-none tracking-[-0.055em] transition-colors group-hover:text-[var(--primary)]">
                          {service.title}
                        </h3>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition-all group-hover:border-[var(--primary)] group-hover:text-[var(--primary)] md:h-12 md:w-12">
                          <Icon name={service.icon} size={19} />
                        </span>
                      </div>
                      <div className="service-detail">
                        <p className="mt-5 max-w-2xl text-[0.92rem] leading-relaxed text-[var(--text-muted)]">{service.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {service.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="lg:sticky lg:top-28 lg:self-start">
            <div className="hairline relative overflow-hidden rounded-[var(--radius)] bg-[var(--surface)] p-7">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--glow-blue)] blur-3xl" />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-[var(--border)] text-[var(--secondary)]">
                  <Icon name="Lightbulb" size={20} />
                </span>
                <p className="mt-7 font-display text-[1.35rem] font-medium leading-snug tracking-[-0.03em]">{cfg.services.note}</p>
                <div className="mt-8 border-t border-[var(--border)] pt-5">
                  <MonoLabel>{cfg.personal.availability}</MonoLabel>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
