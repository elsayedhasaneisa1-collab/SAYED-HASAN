import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Icon } from '../lib/icons';
import { cfg, getVisibleSections, getVisibleSocials, motionTime, scrollToTarget } from '../lib/portfolio';
import { useRuntime } from '../lib/runtime';
import type { SectionId } from '../config/portfolio.config';
import { cn } from '../utils/cn';

const pad = (value: number) => String(value).padStart(2, '0');

export default function Nav() {
  const { resolvedMode, toggleTheme, profile } = useRuntime();
  const sections = getVisibleSections();
  const socials = getVisibleSocials();
  const [active, setActive] = useState<SectionId>(sections[0]?.id ?? 'home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id as SectionId);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.1, 0.3] },
    );
    sections.forEach((section) => {
      const node = document.getElementById(section.id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToTarget(`#${id}`);
  };

  const navCta = cfg.hero.buttons.find((button) => button.href.startsWith('#')) ?? cfg.hero.buttons[0];
  const contactCta = cfg.hero.buttons[1] ?? navCta;

  return (
    <>
      {cfg.effects.animations.scrollProgress && (
        <div className="scroll-progress w-full" aria-label={cfg.labels.scrollProgress} role="progressbar" />
      )}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[100] transition-all duration-500',
          scrolled ? 'border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-xl' : 'border-b border-transparent',
        )}
        style={{ minHeight: 'var(--nav-height)' }}
      >
        <div className="shell flex items-center justify-between gap-5 py-3">
          <button type="button" onClick={() => go(sections[0]?.id ?? 'home')} className="group flex items-center gap-3 text-left" aria-label={cfg.personal.fullName}>
            <span className="logo-chip">
              <img src={cfg.assets.logo} alt={cfg.assets.logoAlt} width={44} height={44} />
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-[0.92rem] font-semibold leading-tight tracking-tight">{cfg.personal.shortName}</span>
              <span className="block font-mono text-[0.56rem] uppercase tracking-[0.18em] text-[var(--text-faint)]">{cfg.hero.eyebrow}</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={cfg.labels.menu}>
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => go(section.id)}
                className={cn(
                  'group relative px-3 py-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] transition-colors duration-300',
                  active === section.id ? 'text-[var(--text)]' : 'text-[var(--text-faint)] hover:text-[var(--text-muted)]',
                )}
              >
                <span className="mr-1.5 text-[var(--primary)]">{pad(section.order)}</span>
                {section.label}
                <span className={cn('absolute bottom-0 left-3 h-px bg-[var(--primary)] transition-all duration-300', active === section.id ? 'w-6' : 'w-0')} />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--text)]"
              aria-label={cfg.labels.themeToggle}
              title={resolvedMode === 'dark' ? cfg.labels.lightMode : cfg.labels.darkMode}
            >
              <Icon name={resolvedMode === 'dark' ? 'Sun' : 'Moon'} size={16} />
            </button>
            <button
              type="button"
              onClick={() => go(contactCta.href.replace('#', ''))}
              className="btn btn-outline btn-small hidden sm:inline-flex"
            >
              <span>{contactCta.label}</span>
              {contactCta.icon && <Icon name={contactCta.icon} size={14} />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] lg:hidden"
              aria-label={menuOpen ? cfg.labels.closeMenu : cfg.labels.menu}
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? 'X' : 'Menu'} size={17} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[95] flex flex-col justify-center bg-[var(--bg)] px-[var(--container-padding)] pt-[var(--nav-height)] lg:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: motionTime(0.45, profile) }}
          >
            <div className="site-grid opacity-60" />
            <nav className="relative z-10 flex flex-col" aria-label={cfg.labels.menu}>
              {sections.map((section, index) => (
                <motion.button
                  key={section.id}
                  type="button"
                  onClick={() => go(section.id)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.045, duration: motionTime(0.4, profile) }}
                  className="group flex items-baseline gap-4 border-b border-[var(--border)] py-3 text-left"
                >
                  <span className="font-mono text-[0.62rem] text-[var(--primary)]">{pad(section.order)}</span>
                  <span className="font-display text-[clamp(1.8rem,9vw,3.2rem)] font-semibold tracking-[-0.05em] transition-colors group-hover:text-[var(--primary)]">
                    {section.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <div className="relative z-10 mt-10 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="tag"
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon name={social.icon} size={13} />
                  {social.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
