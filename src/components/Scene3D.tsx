import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { cfg, getPalette } from '../lib/portfolio';
import { useRuntime } from '../lib/runtime';

const HeroScene = lazy(() => import('./HeroScene'));

export default function Scene3D() {
  const { resolvedMode, profile } = useRuntime();
  const holderRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(!cfg.effects.threeD.lazyLoad);
  const [shouldMount, setShouldMount] = useState(!cfg.effects.threeD.lazyLoad);
  const palette = getPalette(resolvedMode);

  useEffect(() => {
    if (!cfg.effects.threeD.lazyLoad || !cfg.effects.threeD.pauseOffscreen) {
      setInView(true);
      setShouldMount(true);
      return;
    }
    const node = holderRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setShouldMount(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setShouldMount(true);
      },
      { threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const enabled = cfg.effects.threeD.enabled && profile.heavyEffectsAllowed && inView;

  return (
    <div ref={holderRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Lightweight CSS fallback for low-power / reduced-motion devices */}
      {!enabled && (
        <div className="absolute inset-0 overflow-hidden opacity-70">
          <div
            className="absolute left-[58%] top-[24%] h-[min(42vw,520px)] w-[min(42vw,520px)] rounded-full border border-[var(--primary)]/30"
            style={{ boxShadow: '0 0 90px var(--glow-blue) inset' }}
          />
          <div className="absolute left-[62%] top-[32%] h-[min(28vw,340px)] w-[min(28vw,340px)] rotate-45 border border-[var(--secondary)]/25" />
          <div className="absolute left-[68%] top-[40%] h-[min(16vw,190px)] w-[min(16vw,190px)] rounded-full bg-[var(--glow-blue)] blur-3xl" />
        </div>
      )}
      {enabled && shouldMount && (
        <Suspense fallback={null}>
          <HeroScene
            mode={resolvedMode}
            primary={palette.primary}
            secondary={palette.secondary}
            surface={palette.surfaceAlt}
          />
        </Suspense>
      )}
    </div>
  );
}
