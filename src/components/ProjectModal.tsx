import { motion } from 'framer-motion';
import { useEffect, useState, type CSSProperties } from 'react';
import type { Project } from '../config/portfolio.config';
import { Icon } from '../lib/icons';
import { cfg, motionTime } from '../lib/portfolio';
import { useRuntime } from '../lib/runtime';

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { profile } = useRuntime();
  const [activeImage, setActiveImage] = useState(project.image);
  const duration = motionTime(cfg.effects.transitions.duration, profile);
  const labels = cfg.projects;

  useEffect(() => {
    setActiveImage(project.image);
    document.body.classList.add('modal-open');
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <div className="fixed inset-0 z-[160] overflow-y-auto" role="dialog" aria-modal="true" aria-label={project.name}>
      <motion.div
        className="fixed inset-0 bg-[color-mix(in_srgb,var(--bg-deep)_88%,black)] backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: duration * 0.6 }}
        onClick={onClose}
      />
      <motion.div
        className="shell relative z-10 mx-auto my-8 max-w-5xl overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)] md:my-14"
        style={{ '--project-accent': project.accent } as CSSProperties}
        initial={{ opacity: 0, y: 46, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4 md:px-8">
          <div className="flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-faint)]">
            <span className="h-2 w-2 rounded-full" style={{ background: project.accent }} />
            {project.category} / {project.year}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            aria-label={labels.closeLabel}
          >
            {labels.closeLabel}
            <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--border)]">
              <Icon name="X" size={14} />
            </span>
          </button>
        </div>

        <motion.div layoutId={`project-image-${project.id}`} className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-deep)]">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={`${project.name} preview`}
            loading="lazy"
            initial={{ opacity: 0.3, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: duration * 0.8 }}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--surface)_75%,transparent)] to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 md:bottom-8 md:left-8 md:right-8">
            <h3 className="font-display text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.06em]">{project.name}</h3>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--text-muted)]">{project.role}</span>
          </div>
        </motion.div>

        <div className="grid gap-10 p-5 md:p-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="font-display text-[1.25rem] font-medium tracking-tight">{project.subtitle}</p>
            <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-[var(--text-muted)]">{project.longDescription}</p>

            <div className="mt-8">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-faint)]">{labels.highlightsLabel}</div>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-[0.9rem] text-[var(--text-muted)]">
                    <Icon name="Check" size={15} className="mt-1 shrink-0 text-[var(--primary)]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-small">
                <span>{labels.liveLabel}</span>
                <Icon name="ExternalLink" size={14} />
              </a>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-small">
                <span>{labels.codeLabel}</span>
                <Icon name="GitBranch" size={14} />
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-faint)]">{labels.technologiesLabel}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tag" style={{ borderColor: `color-mix(in srgb, ${project.accent} 45%, transparent)` }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-faint)]">{labels.galleryLabel}</div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {project.gallery.map((image) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    className={`aspect-[4/3] overflow-hidden rounded-md border transition-all ${activeImage === image ? 'border-[var(--primary)]' : 'border-transparent opacity-65 hover:opacity-100'}`}
                    aria-label={`${project.name} — ${labels.galleryLabel}`}
                  >
                    <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-[var(--border)] pt-5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--text-faint)]">
              {project.year} · {project.role}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
