import gsap from 'gsap';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cfg } from '../lib/portfolio';
import { Icon } from '../lib/icons';

export default function Intro({ onComplete }: { onComplete: () => void }) {
  const intro = cfg.intro;
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const ringsRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);
  const [videoFailed, setVideoFailed] = useState(!intro.videoSrc);
  const [videoReady, setVideoReady] = useState(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (intro.oncePerSession) {
      try {
        window.sessionStorage.setItem(intro.storageKey, '1');
      } catch {
        /* storage unavailable — intro still closes */
      }
    }
    onComplete();
  }, [intro.oncePerSession, intro.storageKey, onComplete]);

  const skip = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    timelineRef.current?.kill();
    if (intro.oncePerSession) {
      try {
        window.sessionStorage.setItem(intro.storageKey, '1');
      } catch {
        /* ignore */
      }
    }
    if (rootRef.current) {
      gsap.to(rootRef.current, {
        opacity: 0,
        scale: 1.04,
        duration: 0.35 / Math.max(0.25, cfg.effects.speed),
        ease: 'power2.out',
        onComplete,
      });
    } else {
      onComplete();
    }
  }, [intro.oncePerSession, intro.storageKey, onComplete]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const seconds = intro.duration / 1000;
    const outro = intro.transition.duration / Math.max(0.25, cfg.effects.speed);
    const outroStart = Math.max(0, seconds - outro);
    const ctx = gsap.context(() => {
      gsap.set(root, { opacity: 1, scale: 1 });
      gsap.set(haloRef.current, { opacity: 0, scale: 0.55 });
      gsap.set(logoRef.current, { opacity: 0, scale: 0.78, rotate: -5, filter: 'blur(18px)' });
      gsap.set(ringsRef.current, { opacity: 0, scale: 1.28, rotate: -12 });
      gsap.set(captionRef.current, { opacity: 0, y: 22 });
      gsap.set(scanRef.current, { top: '22%', opacity: 0 });
      gsap.set(progressRef.current, { width: '0%' });

      const tl = gsap.timeline({ onComplete: finish });
      timelineRef.current = tl;

      tl.to(haloRef.current, { opacity: 1, scale: 1, duration: seconds * 0.38, ease: 'power2.out' }, 0)
        .to(ringsRef.current, { opacity: 1, scale: 1, rotate: 0, duration: seconds * 0.42, ease: 'power3.out' }, 0.12)
        .to(logoRef.current, { opacity: 1, scale: 1, rotate: 0, filter: 'blur(0px)', duration: seconds * 0.4, ease: 'power3.out' }, 0.12)
        .to(captionRef.current, { opacity: 1, y: 0, duration: seconds * 0.22, ease: 'power2.out' }, seconds * 0.32)
        .to(scanRef.current, { opacity: 0.8, duration: seconds * 0.12 }, seconds * 0.34)
        .to(scanRef.current, { top: '78%', opacity: 0, duration: seconds * 0.55, ease: 'none' }, seconds * 0.34)
        .to(progressRef.current, { width: '100%', duration: seconds, ease: 'none' }, 0)
        .to(logoRef.current, { scale: intro.transition.logoScale, filter: `blur(${intro.transition.blur}px)`, opacity: 0, duration: outro, ease: intro.transition.ease }, outroStart)
        .to(haloRef.current, { scale: 1.7, opacity: 0, duration: outro, ease: 'power2.inOut' }, outroStart)
        .to(ringsRef.current, { scale: 1.5, opacity: 0, duration: outro, ease: 'power2.inOut' }, outroStart)
        .to(captionRef.current, { opacity: 0, y: -18, duration: outro * 0.55, ease: 'power2.in' }, outroStart);

      if (intro.transition.style === 'wipe') {
        tl.to(root, { clipPath: 'inset(0 0 100% 0)', duration: outro, ease: intro.transition.ease }, outroStart);
      } else if (intro.transition.style === 'fade') {
        tl.to(root, { opacity: 0, duration: outro, ease: 'power2.inOut' }, outroStart);
      } else {
        tl.to(root, { opacity: 0, scale: 1.07, filter: `blur(${intro.transition.blur / 2}px)`, duration: outro, ease: intro.transition.ease }, outroStart);
      }
    }, root);

    const timeout = window.setTimeout(finish, intro.duration + 120);
    return () => {
      window.clearTimeout(timeout);
      ctx.revert();
    };
  }, [finish, intro]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && intro.skippable) skip();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [intro.skippable, skip]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = intro.sound ? intro.soundVolume : 0;
    if (intro.sound) {
      void video.play().catch(() => undefined);
    }
  }, [intro.sound, intro.soundVolume]);

  const showVideo = Boolean(intro.videoSrc) && !videoFailed;
  const useCssFallback = !showVideo && intro.fallbackToCss;

  return (
    <div ref={rootRef} className="intro-root" role="dialog" aria-label={intro.caption} aria-modal="true">
      {showVideo && (
        <video
          ref={videoRef}
          className="intro-video"
          src={intro.videoSrc}
          poster={intro.videoPoster}
          autoPlay
          muted={!intro.sound}
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{ opacity: videoReady ? intro.videoOpacity : 0, filter: `blur(${intro.videoBlur}px) saturate(1.15)` }}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          onEnded={finish}
        />
      )}
      {useCssFallback && (
        <div className="intro-fallback" aria-hidden="true">
          <span className="intro-fallback-orb intro-fallback-orb-a" />
          <span className="intro-fallback-orb intro-fallback-orb-b" />
          <span className="intro-fallback-grid" />
        </div>
      )}
      <div className="intro-vignette" aria-hidden="true" />
      <div ref={haloRef} className="intro-halo" aria-hidden="true" />
      <div ref={ringsRef} className="intro-ring" aria-hidden="true" />
      <div ref={scanRef} className="intro-scanline" aria-hidden="true" />
      <div ref={logoRef} className="intro-logo-wrap">
        <img src={intro.logo} alt={cfg.assets.logoAlt} width={360} height={360} />
      </div>
      <div ref={captionRef} className="intro-caption">
        <div className="font-display text-[clamp(1.1rem,2.6vw,2rem)] font-semibold tracking-[0.32em]">
          {intro.caption}
        </div>
        <div className="mt-3 font-mono text-[0.58rem] tracking-[0.3em] text-white/45 sm:text-[0.66rem]">
          {intro.subCaption}
        </div>
      </div>
      {intro.progressBar && (
        <div className="intro-progress-track" aria-hidden="true">
          <div ref={progressRef} className="intro-progress-fill" />
        </div>
      )}
      {intro.skippable && (
        <button type="button" className="intro-skip" onClick={skip}>
          {intro.skipLabel}
          <Icon name="ArrowRight" size={14} />
        </button>
      )}
    </div>
  );
}
