/* ═══════════════════════════════════════════════════════════════
   Hero — سينمائي: اسم ضخم يُكشف بعد انتهاء المقدمة،
   شعار SH عائم، شرائح Parallax مع الماوس، وشريط مهارات
═══════════════════════════════════════════════════════════════ */
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../config/portfolio.config";
import { speed } from "../lib/env";
import { scrollToSection } from "../lib/lenis";
import { playBlip } from "../lib/sound";
import Magnetic from "../components/Magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

function Chip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-line bg-surface/50 px-4 py-2 font-mono text-[10px] tracking-[0.3em] text-dim backdrop-blur-sm">
      {label}
    </span>
  );
}

function Diamond() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden>
      <rect
        x="1.6"
        y="1.6"
        width="4.8"
        height="4.8"
        transform="rotate(45 4 4)"
        fill="var(--c-primary)"
        opacity="0.8"
      />
    </svg>
  );
}

interface HeroProps {
  /** يبدأ العرض بعد انتهاء المقدمة */
  active: boolean;
}

export default function Hero({ active }: HeroProps) {
  const h = portfolio.hero;

  /* Parallax مع الماوس */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 16 });
  const sy = useSpring(my, { stiffness: 55, damping: 16 });
  const logoX = useTransform(sx, (v) => v * -26);
  const logoY = useTransform(sy, (v) => v * -18);
  const aX = useTransform(sx, (v) => v * 20);
  const aY = useTransform(sy, (v) => v * 14);
  const bX = useTransform(sx, (v) => v * -42);
  const bY = useTransform(sy, (v) => v * -28);
  const cX = useTransform(sx, (v) => v * 34);
  const cY = useTransform(sy, (v) => v * 22);

  const onMove = (e: React.MouseEvent) => {
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  const chips = h.chips;

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: active ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8 / speed(), delay, ease: EASE },
  });

  const line = (delay: number) => ({
    initial: { y: "115%" },
    animate: active ? { y: "0%" } : {},
    transition: { duration: 1 / speed(), delay, ease: EASE },
  });

  return (
    <section
      id="home"
      onMouseMove={onMove}
      className="relative flex min-h-screen flex-col overflow-hidden px-6 pt-28 md:px-10 lg:px-16"
    >
      {/* شعار SH العائم (شاشات كبيرة) */}
      <motion.div
        style={{ x: logoX, y: logoY }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={active ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.2 / speed(), delay: 0.5, ease: EASE }}
        className="absolute right-[5%] top-1/2 z-[1] hidden -translate-y-1/2 xl:block"
      >
        <div className="animate-floaty relative">
          <div
            className="absolute -inset-10 rounded-full"
            style={{
              background:
                "radial-gradient(circle, var(--glow-blue), transparent 70%)",
            }}
          />
          <svg
            className="animate-spin-slower absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)]"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden
          >
            <circle
              cx="50"
              cy="50"
              r="48.6"
              stroke="var(--c-gold)"
              strokeOpacity="0.4"
              strokeWidth="0.5"
              strokeDasharray="1.4 4"
            />
          </svg>
          <img
            src={portfolio.profile.logo}
            alt="SH"
            draggable={false}
            className="relative h-60 w-60 select-none rounded-full"
            style={{ filter: "drop-shadow(0 0 46px var(--glow-blue))" }}
          />
        </div>
      </motion.div>

      {/* شرائح عائمة */}
      <motion.div style={{ x: aX, y: aY }} {...fade(1.1)} className="absolute left-[7%] top-[26%] hidden lg:block">
        <Chip label={chips[0]} />
      </motion.div>
      <motion.div style={{ x: bX, y: bY }} {...fade(1.2)} className="absolute right-[32%] top-[20%] hidden lg:block">
        <Chip label={chips[1]} />
      </motion.div>
      <motion.div style={{ x: cX, y: cY }} {...fade(1.3)} className="absolute bottom-[27%] left-[20%] hidden lg:block">
        <Chip label={chips[2]} />
      </motion.div>
      <motion.div style={{ x: aX, y: cY }} {...fade(1.4)} className="absolute bottom-[20%] right-[9%] hidden lg:block">
        <Chip label={chips[3]} />
      </motion.div>

      {/* المحتوى */}
      <div className="relative z-[2] mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        <motion.div {...fade(0.05)} className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-dim md:text-[11px]">
          <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent" />
          <span>{h.kicker}</span>
          <span className="hidden h-px w-16 bg-line sm:block" />
          <span className="hidden text-dim/70 sm:inline">{h.availability}</span>
        </motion.div>

        <h1
          className="mt-7 font-display font-bold leading-[0.94] tracking-tight"
          style={{ fontSize: "var(--fs-hero)" }}
        >
          <span className="block overflow-hidden">
            <motion.span className="block will-change-transform" {...line(0.2)}>
              {h.titleTop}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="text-stroke block will-change-transform"
              {...line(0.34)}
            >
              {h.titleBottom}
            </motion.span>
          </span>
        </h1>

        <motion.p {...fade(0.7)} className="mt-8 max-w-xl text-base leading-relaxed text-dim md:text-lg">
          {h.subtitle}
        </motion.p>

        <motion.div {...fade(0.85)} className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic>
            <button
              onClick={() => {
                playBlip("click");
                scrollToSection("projects", 76);
              }}
              className="glow-primary group flex items-center gap-3 rounded-full bg-primary px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-canvas transition-colors hover:brightness-110"
            >
              {h.ctaPrimary}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </button>
          </Magnetic>
          <Magnetic>
            <button
              onClick={() => {
                playBlip("click");
                scrollToSection("contact", 76);
              }}
              className="flex items-center gap-3 rounded-full border border-line px-7 py-4 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:border-primary/60 hover:bg-primary/5"
            >
              {h.ctaSecondary}
            </button>
          </Magnetic>
        </motion.div>

        <motion.div {...fade(1.0)} className="mt-14 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-dim">
          <span className="text-primary">+</span>
          {portfolio.profile.location}
        </motion.div>
      </div>

      {/* مؤشر التمرير */}
      <div className="absolute bottom-24 left-1/2 z-[2] hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-dim">
          {portfolio.ui.scroll}
        </span>
        <span className="relative block h-10 w-px overflow-hidden bg-line">
          <span className="animate-scroll-line absolute inset-0 bg-primary" />
        </span>
      </div>

      {/* شريط المهارات المتحرك */}
      <div className="relative z-[2] mt-16 overflow-hidden border-y border-line py-4">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...h.marquee, ...h.marquee].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.3em] text-dim"
            >
              {t}
              <Diamond />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
