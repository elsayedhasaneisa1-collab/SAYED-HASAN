import { motion } from 'framer-motion';
import type { MouseEvent, ReactNode } from 'react';
import { useRef } from 'react';
import type { CTA, SectionId } from '../config/portfolio.config';
import { Icon } from '../lib/icons';
import { cfg, getSection, motionTime, scrollToTarget } from '../lib/portfolio';
import { useRuntime } from '../lib/runtime';
import { cn } from '../utils/cn';

/* -------------------------------------------------------------- reveal */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const { profile, introComplete } = useRuntime();
  const enabled = profile.animationsAllowed && cfg.effects.animations.scrollReveal;
  if (!enabled) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={introComplete ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
      transition={{ duration: motionTime(0.85, profile), delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  lines,
  className,
  stagger = 0.12,
}: {
  lines: { text: string; accent?: boolean; outline?: boolean }[];
  className?: string;
  stagger?: number;
}) {
  const { profile, introComplete } = useRuntime();
  const enabled = profile.animationsAllowed && cfg.effects.animations.textReveal;
  return (
    <span className={cn('block', className)}>
      {lines.map((line, lineIndex) => (
        <span key={`${line.text}-${lineIndex}`} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={cn(
              'block font-display font-semibold uppercase',
              line.accent && 'text-accent',
              line.outline && 'text-outline',
            )}
            initial={enabled ? { y: '110%', opacity: 0 } : false}
            animate={enabled && introComplete ? { y: 0, opacity: 1 } : undefined}
            transition={{
              duration: motionTime(1.05, profile),
              delay: 0.25 + lineIndex * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------- buttons */
const playUiSound = (kind: 'hover' | 'click') => {
  const sound = cfg.effects.sound;
  const url = kind === 'click' ? sound.clickSoundUrl : sound.hoverSoundUrl;
  if (!sound.enabled || !url) return; // never auto-played; only from explicit pointer events
  const audio = new Audio(url);
  audio.volume = sound.volume;
  void audio.play().catch(() => undefined);
};

export interface ActionProps {
  cta: CTA;
  className?: string;
  small?: boolean;
  onNavigate?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  children?: ReactNode;
}

export function MagneticButton({
  cta,
  className,
  small,
  onNavigate,
  type = 'button',
  disabled,
  children,
}: ActionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { profile } = useRuntime();
  const magnetic =
    profile.animationsAllowed &&
    cfg.effects.animations.magneticButtons &&
    cfg.effects.cursor.magneticStrength > 0;

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * cfg.effects.cursor.magneticStrength;
    const y = (event.clientY - rect.top - rect.height / 2) * cfg.effects.cursor.magneticStrength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    playUiSound('click');
    onNavigate?.();
    if (cta.href.startsWith('#')) {
      event.preventDefault();
      scrollToTarget(cta.href);
    }
  };

  const classes = cn(
    'btn',
    cta.variant === 'primary' && 'btn-primary',
    (!cta.variant || cta.variant === 'outline') && 'btn-outline',
    cta.variant === 'ghost' && 'btn-ghost',
    small && 'btn-small',
    className,
  );

  const content = (
    <>
      <span>{children ?? cta.label}</span>
      {cta.icon && <Icon name={cta.icon} size={small ? 14 : 16} />}
    </>
  );

  const shared = {
    className: classes,
    'data-magnetic': magnetic ? 'true' : undefined,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    onClick: handleClick,
    onMouseEnter: () => playUiSound('hover'),
    'aria-label': cta.label,
  };

  if (type === 'submit') {
    return (
      <button
        {...shared}
        ref={(node) => { ref.current = node; }}
        type="submit"
        disabled={disabled}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      {...shared}
      ref={(node) => { ref.current = node; }}
      href={cta.href}
      target={cta.target ?? (cta.href.startsWith('http') ? '_blank' : undefined)}
      rel={cta.href.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {content}
    </a>
  );
}

export function IconLink({
  href,
  label,
  icon,
  className,
  small,
}: {
  href: string;
  label: string;
  icon: string;
  className?: string;
  small?: boolean;
}) {
  const cta: CTA = { label, href, icon, variant: 'outline' };
  return <MagneticButton cta={cta} small={small} className={className} />;
}

/* ------------------------------------------------------ section header */
export function SectionHeader({
  id,
  compact = false,
  showButtons = true,
}: {
  id: SectionId;
  compact?: boolean;
  showButtons?: boolean;
}) {
  const section = getSection(id);
  return (
    <div className="mb-14 md:mb-20">
      <Reveal>
        <div className="eyebrow mb-7">
          <span>{section.eyebrow}</span>
          <span className="eyebrow-dot" />
        </div>
      </Reveal>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <Reveal delay={0.08} className="max-w-3xl">
          <h2 className="section-heading">
            {section.title}{' '}
            {section.titleAccent && <span className="text-accent">{section.titleAccent}</span>}
          </h2>
        </Reveal>
        <Reveal delay={0.16} className={cn('max-w-md', compact && 'max-w-sm')}>
          {section.description && <p className="text-soft text-[0.98rem] leading-relaxed">{section.description}</p>}
          {showButtons && section.buttons && section.buttons.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-3">
              {section.buttons.map((button) => (
                <MagneticButton key={button.label} cta={button} small />
              ))}
            </div>
          )}
        </Reveal>
      </div>
      <div className="section-rule mt-12" />
    </div>
  );
}

/* ---------------------------------------------------------- miscellany */
export function MonoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[var(--text-faint)]', className)}>
      {children}
    </span>
  );
}
