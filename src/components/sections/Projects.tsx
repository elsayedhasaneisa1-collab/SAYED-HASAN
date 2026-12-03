import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useCallback, useState, type CSSProperties, type MouseEvent } from 'react';
import type { Project } from '../../config/portfolio.config';
import { Icon } from '../../lib/icons';
import { cfg, getProjectCategories, getSection, getVisibleProjects } from '../../lib/portfolio';
import { useRuntime } from '../../lib/runtime';
import ProjectModal from '../ProjectModal';
import { MonoLabel, Reveal, SectionHeader } from '../ui';
import { cn } from '../../utils/cn';

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (project: Project) => void }) {
  const { profile } = useRuntime();
  const tiltEnabled = profile.animationsAllowed && cfg.effects.animations.hover3D;
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 22 });

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (!tiltEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 7);
    rotateY.set(px * 9);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const open = () => onOpen(project);
  const featured = Boolean(project.featured);

  return (
    <Reveal delay={Math.min(index * 0.08, 0.32)} className={cn('h-full', featured && 'lg:col-span-2')}>
      <div style={{ '--project-accent': project.accent } as CSSProperties} className="h-full">
        <motion.article
          role="button"
          tabIndex={0}
          aria-label={`${cfg.projects.viewProjectLabel}: ${project.name}`}
          onClick={open}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              open();
            }
          }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className={cn('project-card liquid-hover group h-full cursor-pointer', cfg.effects.animations.liquidDistortion && 'liquid-hover')}
          style={{ rotateX: springX, rotateY: springY, transformPerspective: 1100 }}
        >
          <motion.div
            layoutId={`project-image-${project.id}`}
            className={cn('project-media', featured ? 'aspect-[16/9] lg:aspect-[21/8]' : 'aspect-[16/10]')}
          >
            <img src={project.image} alt={`${project.name} — ${project.subtitle}`} loading="lazy" decoding="async" />
            <div className="absolute left-4 top-4 flex gap-2">
              <span className="tag !border-[color-mix(in_srgb,var(--project-accent)_55%,transparent)] !bg-[var(--bg-deep)]/70 !text-[var(--text)]">
                {project.category}
              </span>
            </div>
            <div className="absolute right-4 top-4 z-10 flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/70">
              {project.year}
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-black/25 backdrop-blur-md transition-all group-hover:border-[var(--project-accent)] group-hover:bg-[var(--project-accent)]">
                <Icon name="ArrowUpRight" size={15} />
              </span>
            </div>
          </motion.div>

          <div className="flex flex-1 flex-col p-5 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="project-index mb-3">/ {String(index + 1).padStart(2, '0')}</div>
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-none tracking-[-0.05em]">{project.name}</h3>
                <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-[var(--text-faint)]">{project.subtitle}</p>
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-[0.9rem] leading-relaxed text-[var(--text-muted)]">{project.description}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, featured ? 5 : 3).map((tech) => (
                  <span key={tech} className="tag">{tech}</span>
                ))}
              </div>
              <span className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text)]">
                {cfg.projects.viewProjectLabel}
                <Icon name="ArrowUpRight" size={14} />
              </span>
            </div>
          </div>
        </motion.article>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const section = getSection('projects');
  const categories = getProjectCategories();
  const [filter, setFilter] = useState(categories[0]);
  const [selected, setSelected] = useState<Project | null>(null);
  const projects = getVisibleProjects().filter((project) => filter === categories[0] || project.category === filter);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id={section.id} className="section-shell">
      <div className="shell">
        <SectionHeader id={section.id} />
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <Reveal>
            <div className="flex flex-wrap gap-2" role="group" aria-label={cfg.projects.headingNote}>
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={cn(
                    'tag px-4 py-2 transition-all',
                    filter === category
                      ? '!border-[var(--primary)] !bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] !text-[var(--text)]'
                      : '',
                  )}
                  aria-pressed={filter === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <MonoLabel>{cfg.projects.headingNote}</MonoLabel>
          </Reveal>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-7">
          <MonoLabel>{cfg.labels.viewAll}</MonoLabel>
          <div className="flex items-center gap-3">
            <span className="font-display text-[2rem] font-semibold leading-none">{String(projects.length).padStart(2, '0')}</span>
            <MonoLabel>{cfg.projects.headingNote}</MonoLabel>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
