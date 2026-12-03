/* شريط تقدم التمرير أعلى الصفحة — GSAP ScrollTrigger */
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animationsEnabled } from "../lib/env";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    if (!animationsEnabled()) {
      /* تحديث يدوي بسيط عند تعطيل الأنيميشن */
      const update = () => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      };
      update();
      window.addEventListener("scroll", update, { passive: true });
      return () => window.removeEventListener("scroll", update);
    }
    const tw = gsap.to(el, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.35 },
    });
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px]">
      <div
        ref={barRef}
        className="h-full origin-left scale-x-0"
        style={{
          background: "linear-gradient(90deg, var(--c-primary), var(--c-accent))",
        }}
      />
    </div>
  );
}
