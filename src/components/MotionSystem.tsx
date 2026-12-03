import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect } from 'react';
import { cfg } from '../lib/portfolio';
import { useRuntime } from '../lib/runtime';

gsap.registerPlugin(ScrollTrigger);

export default function MotionSystem() {
  const { profile } = useRuntime();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = profile.reducedMotion || !cfg.effects.enabled;
    let frame = 0;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let ctx: gsap.Context | null = null;

    const updateProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const value = Math.min(1, Math.max(0, window.scrollY / max));
      root.style.setProperty('--scroll-progress', String(value));
      document.querySelectorAll<HTMLElement>('.scroll-progress').forEach((el) => {
        el.style.transform = `scaleX(${value})`;
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!cfg.effects.animations.dynamicLighting || reduce) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--mouse-x', `${event.clientX}px`);
        root.style.setProperty('--mouse-y', `${event.clientY}px`);
      });
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();

    if (!reduce && cfg.effects.smoothScroll.enabled) {
      const exponent = cfg.effects.smoothScroll.easing;
      lenis = new Lenis({
        duration: cfg.effects.smoothScroll.duration / Math.max(0.25, cfg.effects.speed),
        easing: (t: number) => 1 - Math.pow(1 - t, Math.max(1, exponent)),
        wheelMultiplier: cfg.effects.smoothScroll.wheelMultiplier,
        touchMultiplier: cfg.effects.smoothScroll.touchMultiplier,
        anchors: true,
        autoRaf: false,
      });
      lenis.on('scroll', ScrollTrigger.update);
      lenis.on('scroll', updateProgress);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    if (!reduce && cfg.effects.animations.scrollAnimations) {
      ctx = gsap.context(() => {
        if (cfg.effects.animations.parallax) {
          gsap.utils.toArray<HTMLElement>('.parallax-layer').forEach((el) => {
            const depth = Number(el.dataset.depth || 1);
            gsap.to(el, {
              yPercent: -12 * depth * cfg.effects.density,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            });
          });
        }
        gsap.utils.toArray<HTMLElement>('[data-scroll-fade]').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 42 },
            {
              opacity: 1,
              y: 0,
              duration: cfg.effects.transitions.duration / Math.max(0.25, cfg.effects.speed),
              ease: cfg.effects.transitions.ease,
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            },
          );
        });
      });
    }

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refresh);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', updateProgress);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      ctx?.revert();
    };
  }, [profile]);

  return null;
}
