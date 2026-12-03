import {
  portfolioConfig,
  type Palette,
  type Project,
  type SectionConfig,
  type SectionId,
  type Skill,
  type SocialLink,
  type ExperienceItem,
  type Service,
  type Stat,
  type ThemeChoice,
} from '../config/portfolio.config';

export const cfg = portfolioConfig;

/* ------------------------------------------------------------------ data */
export const visibleByOrder = <T extends { visible: boolean; order: number }>(items: T[]): T[] =>
  [...items].filter((item) => item.visible).sort((a, b) => a.order - b.order);

export const getVisibleSections = (): SectionConfig[] => visibleByOrder(cfg.sections);
export const getVisibleProjects = (): Project[] => visibleByOrder(cfg.projects.items);
export const getVisibleSkills = (): Skill[] => visibleByOrder(cfg.skills.items);
export const getVisibleExperience = (): ExperienceItem[] => visibleByOrder(cfg.experience.items);
export const getVisibleServices = (): Service[] => visibleByOrder(cfg.services.items);
export const getVisibleSocials = (): SocialLink[] => visibleByOrder(cfg.personal.socials);
export const getVisibleStats = (): Stat[] => visibleByOrder(cfg.stats);

export const getSection = (id: SectionId): SectionConfig =>
  cfg.sections.find((section) => section.id === id) ?? cfg.sections[0];

export const getProjectCategories = (): string[] => [
  cfg.projects.allFilterLabel,
  ...Array.from(new Set(getVisibleProjects().map((project) => project.category))),
];

export const getSkillsByCategory = (): { category: string; items: Skill[] }[] => {
  const map = new Map<string, Skill[]>();
  getVisibleSkills().forEach((skill) => {
    const bucket = map.get(skill.category) ?? [];
    bucket.push(skill);
    map.set(skill.category, bucket);
  });
  return Array.from(map.entries()).map(([category, items]) => ({ category, items }));
};

/* ----------------------------------------------------------------- theme */
export const getSystemMode = (): 'dark' | 'light' =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

export const resolveMode = (choice: ThemeChoice): 'dark' | 'light' =>
  choice === 'system' ? getSystemMode() : choice;

export const getPalette = (mode: 'dark' | 'light'): Palette => cfg.theme[mode];

export const readStoredMode = (): ThemeChoice | null => {
  if (!cfg.theme.persistChoice) return null;
  try {
    const stored = window.localStorage.getItem(cfg.theme.storageKey);
    return stored === 'dark' || stored === 'light' || stored === 'system' ? stored : null;
  } catch {
    return null;
  }
};

export const writeStoredMode = (mode: ThemeChoice): void => {
  if (!cfg.theme.persistChoice) return;
  try {
    window.localStorage.setItem(cfg.theme.storageKey, mode);
  } catch {
    /* storage can be unavailable in private mode */
  }
};

export const applyThemeVariables = (mode: 'dark' | 'light'): void => {
  const p = getPalette(mode);
  const root = document.documentElement;
  const set = (name: string, value: string | number) => root.style.setProperty(name, String(value));

  root.dataset.theme = mode;
  root.style.colorScheme = mode;

  set('--bg', p.bg);
  set('--bg-deep', p.bgDeep);
  set('--surface', p.surface);
  set('--surface-alt', p.surfaceAlt);
  set('--text', p.text);
  set('--text-muted', p.textMuted);
  set('--text-faint', p.textFaint);
  set('--border', p.border);
  set('--primary', p.primary);
  set('--secondary', p.secondary);
  set('--accent-warm', p.accentWarm);
  set('--glow-blue', p.glowBlue);
  set('--glow-green', p.glowGreen);
  set('--grid-line', p.gridLine);
  set('--shadow', p.shadow);

  set('--font-display', cfg.theme.fonts.display);
  set('--font-body', cfg.theme.fonts.body);
  set('--font-mono', cfg.theme.fonts.mono);
  set('--hero-size', cfg.theme.typography.heroSize);
  set('--heading-size', cfg.theme.typography.headingSize);
  set('--body-size', cfg.theme.typography.bodySize);
  set('--display-tracking', cfg.theme.typography.displayTracking);
  set('--body-line-height', cfg.theme.typography.lineHeight);
  set('--type-scale', cfg.theme.typography.scale);
  set('--max-width', cfg.theme.layout.maxWidth);
  set('--nav-height', cfg.theme.layout.navHeight);
  set('--radius', cfg.theme.layout.radius);
  set('--container-padding', cfg.theme.layout.containerPadding);
  set('--border-width', cfg.theme.layout.borderWidth);

  set('--light-intensity', cfg.theme.lighting.intensity);
  set('--ambient-light', cfg.theme.lighting.ambient);
  set('--glow-opacity', cfg.theme.lighting.glowOpacity);
  set('--mouse-light-radius', `${cfg.theme.lighting.mouseLightRadius}px`);
  set('--mouse-light-opacity', cfg.theme.lighting.mouseLightOpacity);
  set('--theme-transition', `${cfg.theme.transitionDuration}ms`);
  set('--motion-speed', cfg.effects.speed);
  set('--motion-duration', `${cfg.effects.transitions.duration / cfg.effects.speed}s`);
  set('--fx-density', cfg.effects.density);
  set('--cursor-size', `${cfg.effects.cursor.size}px`);
  set('--cursor-ring', `${cfg.effects.cursor.ringSize}px`);
  set('--intro-duration', `${cfg.intro.duration}ms`);

  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColor) themeColor.content = p.bg;
};

/* ------------------------------------------------------------------- SEO */
export const applyDocumentMeta = (): void => {
  document.title = cfg.seo.title;
  document.documentElement.lang = cfg.seo.locale.split('_')[0] || 'en';

  const upsertMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attribute, key);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  upsertMeta('meta[name="description"]', 'name', 'description', cfg.seo.description);
  upsertMeta('meta[name="keywords"]', 'name', 'keywords', cfg.seo.keywords.join(', '));
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', cfg.seo.ogTitle);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', cfg.seo.ogDescription);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', cfg.assets.ogImage);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', cfg.seo.siteUrl);
  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', cfg.seo.ogTitle);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', cfg.assets.ogImage);
  if (cfg.seo.twitterHandle) {
    upsertMeta('meta[name="twitter:site"]', 'name', 'twitter:site', cfg.seo.twitterHandle);
  }

  let favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.rel = 'icon';
    document.head.appendChild(favicon);
  }
  favicon.href = cfg.assets.favicon;
};

export const injectGoogleFonts = (): void => {
  if (!cfg.theme.fonts.googleFontsUrl) return;
  const id = 'portfolio-google-fonts';
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = cfg.theme.fonts.googleFontsUrl;
  document.head.appendChild(link);
};

/* ----------------------------------------------------------- performance */
export interface PerformanceProfile {
  reducedMotion: boolean;
  lowPower: boolean;
  heavyEffectsAllowed: boolean;
  animationsAllowed: boolean;
  speed: number;
}

export const getPerformanceProfile = (): PerformanceProfile => {
  const media = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reducedMotion = Boolean(cfg.effects.respectReducedMotion && media?.matches);
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency ?? 8 : 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const lowPower =
    cfg.effects.disableOnLowPower &&
    (cores <= cfg.effects.lowPowerCores || memory <= cfg.effects.lowPowerMemoryGB);
  return {
    reducedMotion,
    lowPower,
    heavyEffectsAllowed: cfg.effects.enabled && !reducedMotion && !lowPower,
    animationsAllowed: cfg.effects.enabled && !reducedMotion,
    speed: cfg.effects.speed,
  };
};

export const motionTime = (seconds: number, profile: PerformanceProfile): number =>
  profile.animationsAllowed ? seconds / Math.max(0.25, profile.speed) : 0;

export const scrollToTarget = (href: string): void => {
  if (!href.startsWith('#')) {
    window.open(href, '_blank', 'noopener,noreferrer');
    return;
  }
  const target = document.querySelector(href);
  if (target) target.scrollIntoView({ behavior: getPerformanceProfile().reducedMotion ? 'auto' : 'smooth', block: 'start' });
};
