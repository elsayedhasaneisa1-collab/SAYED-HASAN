import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ThemeChoice } from './config/portfolio.config';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Intro from './components/Intro';
import MotionSystem from './components/MotionSystem';
import Nav from './components/Nav';
import { sectionComponents } from './components/sections/SectionRenderer';
import {
  applyThemeVariables,
  cfg,
  getPerformanceProfile,
  getSystemMode,
  getVisibleSections,
  readStoredMode,
  resolveMode,
  writeStoredMode,
} from './lib/portfolio';
import { RuntimeProvider } from './lib/runtime';

const shouldPlayIntro = (): boolean => {
  if (!cfg.intro.enabled) return false;
  if (cfg.intro.oncePerSession) {
    try {
      return window.sessionStorage.getItem(cfg.intro.storageKey) !== '1';
    } catch {
      return true;
    }
  }
  return true;
};

export default function App() {
  const sections = useMemo(() => getVisibleSections(), []);
  const profile = useMemo(() => getPerformanceProfile(), []);
  const [mode, setMode] = useState<ThemeChoice>(
    () => readStoredMode() ?? (cfg.theme.respectSystemPreference ? 'system' : cfg.theme.defaultMode),
  );
  const [systemMode, setSystemMode] = useState<'dark' | 'light'>(() => getSystemMode());
  const [introComplete, setIntroComplete] = useState(() => profile.reducedMotion || !shouldPlayIntro());

  const resolvedMode = mode === 'system' ? systemMode : mode;

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: light)');
    const update = () => setSystemMode(getSystemMode());
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    applyThemeVariables(resolvedMode);
    writeStoredMode(mode);
  }, [mode, resolvedMode]);

  useEffect(() => {
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: cfg.personal.fullName,
      jobTitle: cfg.personal.role,
      description: cfg.seo.description,
      email: `mailto:${cfg.personal.email}`,
      url: cfg.seo.siteUrl,
      image: cfg.assets.profile,
      sameAs: cfg.personal.socials.filter((social) => social.visible && social.url.startsWith('http')).map((social) => social.url),
    };
    let script = document.querySelector<HTMLScriptElement>('#portfolio-structured-data');
    if (!script) {
      script = document.createElement('script');
      script.id = 'portfolio-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, []);

  useEffect(() => {
    if (!introComplete) return;
    const timer = window.setTimeout(() => window.dispatchEvent(new Event('resize')), 150);
    return () => window.clearTimeout(timer);
  }, [introComplete]);

  const toggleTheme = useCallback(() => {
    setMode(resolveMode(mode) === 'dark' ? 'light' : 'dark');
  }, [mode]);

  const finishIntro = useCallback(() => setIntroComplete(true), []);

  const runtime = useMemo(
    () => ({ mode, resolvedMode, profile, toggleTheme, introComplete }),
    [mode, resolvedMode, profile, toggleTheme, introComplete],
  );

  return (
    <RuntimeProvider value={runtime}>
      <a className="skip-link" href={`#${sections[0]?.id ?? 'home'}`}>{cfg.labels.skipToContent}</a>
      <div className="site-bg" aria-hidden="true" />
      <div className="site-grid" aria-hidden="true" />
      {cfg.effects.animations.dynamicLighting && profile.animationsAllowed && <div className="mouse-light" aria-hidden="true" />}
      {cfg.effects.animations.grain && <div className="site-noise" aria-hidden="true" />}

      <CustomCursor />
      <MotionSystem />
      <Nav />

      <main id="main" className="relative z-10">
        {sections.map((section) => {
          const Component = sectionComponents[section.id];
          return Component ? <Component key={section.id} /> : null;
        })}
      </main>
      <Footer />

      {!introComplete && <Intro onComplete={finishIntro} />}
    </RuntimeProvider>
  );
}
