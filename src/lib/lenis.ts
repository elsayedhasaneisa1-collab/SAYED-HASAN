/* التمرير الناعم عبر Lenis — Singleton مع دوال تنقّل للأقسام */
import Lenis from "lenis";

let lenis: Lenis | null = null;

const EASE = (t: number) => 1 - Math.pow(1 - t, 4);

export function initLenis(): Lenis | null {
  if (lenis || typeof window === "undefined") return lenis;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  const raf = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  return lenis;
}

export function stopScroll() {
  lenis?.stop();
}

export function startScroll() {
  lenis?.start();
}

export function scrollToSection(id: string, offset = 0) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - offset;
  if (lenis) {
    lenis.scrollTo(y, { duration: 1.2, easing: EASE });
  } else {
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.2, easing: EASE });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export function destroyLenis() {
  lenis?.destroy();
  lenis = null;
}
