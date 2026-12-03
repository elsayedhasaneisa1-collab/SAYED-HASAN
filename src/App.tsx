/* ═══════════════════════════════════════════════════════════════
   App — نقطة التجميع:
   الثيم · المقدمة · Lenis · الخلفية 3D · الأقسام (من الإعدادات)
═══════════════════════════════════════════════════════════════ */
import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { FC } from "react";
import { portfolio, type SectionConfig, type SectionId } from "./config/portfolio.config";
import {
  applyTheme,
  applyTypography,
  initialTheme,
  persistTheme,
  type ThemeMode,
} from "./lib/theme";
import { animationsEnabled, prefersReducedMotion, threeEnabled } from "./lib/env";
import { initLenis, startScroll, stopScroll } from "./lib/lenis";
import Intro, { introSeen, markIntroSeen } from "./components/Intro";
import Cursor, { shouldShowCursor } from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import BrandIcon from "./components/BrandIcon";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Services from "./sections/Services";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

/* كسل تحميل مشهد Three.js (أداء) */
const Background3D = lazy(() => import("./components/Background3D"));

interface SectionProps {
  section: SectionConfig;
  index: number;
}

const SECTION_COMPONENTS: Partial<Record<SectionId, FC<SectionProps>>> = {
  about: About,
  projects: Projects,
  skills: Skills,
  experience: Experience,
  services: Services,
  contact: Contact,
};

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => initialTheme());
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [introDone, setIntroDone] = useState(
    () => !portfolio.intro.enabled || introSeen() || prefersReducedMotion()
  );

  const showIntro =
    portfolio.intro.enabled && !introSeen() && !prefersReducedMotion();

  /* ── الثيم ── */
  useEffect(() => {
    applyTypography();
    applyTheme(theme);
    persistTheme(theme);
  }, [theme]);

  /* ── التمرير الناعم ── */
  useEffect(() => {
    if (portfolio.effects.smoothScroll && animationsEnabled()) {
      initLenis();
    }
  }, []);

  /* ── قفل التمرير أثناء المقدمة ── */
  useEffect(() => {
    if (!introDone) {
      document.body.style.overflow = "hidden";
      stopScroll();
    } else {
      document.body.style.overflow = "";
      startScroll();
    }
  }, [introDone]);

  /* ── حالة التمرير + القسم النشط ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = portfolio.sections.filter((s) => s.enabled).map((s) => s.id);
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveSection(e.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const finishIntro = () => {
    markIntroSeen();
    setIntroDone(true);
  };

  const visibleSections = portfolio.sections.filter((s) => s.enabled);

  return (
    <MotionConfig reducedMotion="user">
      <div className="themed relative min-h-screen font-body text-ink selection:bg-primary/30">
        {/* مؤشر الماوس */}
        {shouldShowCursor() && <IntroCursor />}

        {/* الخلفية 3D (بعد انتهاء المقدمة) */}
        {introDone && threeEnabled() && (
          <Suspense fallback={null}>
            <Background3D theme={theme} />
          </Suspense>
        )}

        {/* فينييت سينمائي للوضع الداكن */}
        {theme === "dark" && (
          <div
            className="pointer-events-none fixed inset-0 z-[5]"
            style={{
              background:
                "radial-gradient(ellipse 120% 90% at 50% 12%, transparent 58%, rgba(2,4,8,0.5) 100%)",
            }}
            aria-hidden
          />
        )}

        <ScrollProgress />
        <Navbar
          theme={theme}
          scrolled={scrolled}
          activeSection={activeSection}
          onToggleTheme={() =>
            setTheme((t) => (t === "dark" ? "light" : "dark"))
          }
        />

        {/* قضبان جانبية (شاشات كبيرة) */}
        <aside className="fixed left-7 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-center gap-5 xl:flex">
          {portfolio.profile.socials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="text-dim transition-colors hover:text-primary"
            >
              <BrandIcon id={s.id} className="h-4 w-4" />
            </a>
          ))}
          <span className="h-14 w-px bg-line" />
          <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent" />
        </aside>
        <aside className="fixed right-7 top-1/2 z-[60] hidden -translate-y-1/2 xl:block">
          <span
            className="font-mono text-[9px] uppercase tracking-[0.5em] text-dim/60"
            style={{ writingMode: "vertical-rl" }}
          >
            {portfolio.profile.fullName} — Portfolio
          </span>
        </aside>

        <main className="relative z-[10]">
          {visibleSections.map((s, i) => {
            if (s.id === "home") return <Hero key="home" active={introDone} />;
            const P = SECTION_COMPONENTS[s.id];
            if (!P) return null;
            const idx = visibleSections
              .slice(0, i)
              .filter((x) => x.id !== "home").length;
            return <P key={s.id} section={s} index={idx} />;
          })}
        </main>

        <Footer />

        {/* المقدمة السينمائية */}
        {showIntro && !introDone && <Intro onDone={finishIntro} />}
      </div>
    </MotionConfig>
  );
}

/* عازل بسيط لمؤشر الماوس */
function IntroCursor() {
  return <Cursor />;
}
