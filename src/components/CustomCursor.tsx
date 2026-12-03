import { useEffect, useRef } from 'react';
import { cfg } from '../lib/portfolio';
import { useRuntime } from '../lib/runtime';

export default function CustomCursor() {
  const { profile } = useRuntime();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const hideOnTouch = cfg.effects.cursor.hideOnTouch && !finePointer;
    const enabled = cfg.effects.cursor.enabled && cfg.effects.enabled && profile.animationsAllowed && !hideOnTouch;
    if (!enabled) return;

    document.body.classList.add('custom-cursor');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;

    const onMove = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const interactive = target?.closest('a, button, [data-magnetic], input, textarea');
      ringRef.current?.classList.toggle('is-active', Boolean(interactive));
    };

    const loop = () => {
      const follow = Math.min(0.9, Math.max(0.04, cfg.effects.cursor.followSpeed));
      ringX += (mouseX - ringX) * follow;
      ringY += (mouseY - ringY) * follow;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove('custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      cancelAnimationFrame(raf);
    };
  }, [profile]);

  if (!cfg.effects.cursor.enabled || !cfg.effects.enabled) return null;

  return (
    <div aria-hidden="true" style={{ mixBlendMode: cfg.effects.cursor.blendMode }}>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
}
