import { motion } from 'framer-motion';
import { Icon } from '../../lib/icons';
import { cfg, getSection, getSkillsByCategory, motionTime } from '../../lib/portfolio';
import { useRuntime } from '../../lib/runtime';
import { MonoLabel, Reveal, SectionHeader } from '../ui';

export default function Skills() {
  const section = getSection('skills');
  const groups = getSkillsByCategory();
  const { profile, introComplete } = useRuntime();
  const duration = motionTime(1.1, profile);

  return (
    <section id={section.id} className="section-shell">
      <div className="shell">
        <SectionHeader id={section.id} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group, groupIndex) => (
            <Reveal key={group.category} delay={groupIndex * 0.08} className="h-full">
              <div className="hairline liquid-hover flex h-full flex-col rounded-[var(--radius)] bg-[color-mix(in_srgb,var(--surface)_58%,transparent)] p-6 md:p-8">
                <div className="mb-8 flex items-baseline justify-between border-b border-[var(--border)] pb-5">
                  <h3 className="font-display text-[1.35rem] font-semibold tracking-[-0.04em]">{group.category}</h3>
                  <MonoLabel>{String(group.items.length).padStart(2, '0')} / {cfg.skills.allCategoriesLabel}</MonoLabel>
                </div>
                <div className="space-y-7">
                  {group.items.map((skill, index) => (
                    <div key={skill.id} className="group/skill">
                      <div className="flex items-start gap-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--border)] text-[var(--primary)] transition-all duration-300 group-hover/skill:border-[var(--primary)] group-hover/skill:bg-[color-mix(in_srgb,var(--primary)_10%,transparent)]">
                          <Icon name={skill.icon} size={18} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-3">
                            <h4 className="font-display text-[1rem] font-medium tracking-tight">{skill.name}</h4>
                            <span className="font-mono text-[0.6rem] text-[var(--text-faint)]">{String(skill.level).padStart(2, '0')}%</span>
                          </div>
                          <p className="mt-1 text-[0.82rem] leading-relaxed text-[var(--text-muted)]">{skill.description}</p>
                          <div className="skill-bar mt-4">
                            <motion.span
                              initial={{ scaleX: 0 }}
                              animate={introComplete && profile.animationsAllowed ? { scaleX: skill.level / 100 } : undefined}
                              whileInView={introComplete && profile.animationsAllowed ? { scaleX: skill.level / 100 } : undefined}
                              viewport={{ once: true }}
                              transition={{ duration, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                              style={{ width: '100%' }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-[0.9rem] text-[var(--text-muted)]">{cfg.skills.note}</p>
          <MonoLabel>{cfg.skills.allCategoriesLabel}</MonoLabel>
        </Reveal>
      </div>
    </section>
  );
}
