/* ═══════════════════════════════════════════════════════════════
   شاشة الافتتاحية السينمائية
   • يشغّل فيديو /media/intro.mp4 إن وُجد (ضعه في public/media)
   • إن لم يوجد → افتتاحية بديلة CSS + GSAP بنفس الروح
   • تُشغَّل مرة واحدة في الجلسة + زر تخطي + انتقال Iris سينمائي
═══════════════════════════════════════════════════════════════ */
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { portfolio } from "../config/portfolio.config";

const INTRO_KEY = "sh-intro-seen";

export function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function introSeen(): boolean {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

interface IntroProps {
  onDone: () => void;
}

export default function Intro({ onDone }: IntroProps) {
  const irisRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"checking" | "video" | "gsap">("checking");
  const doneRef = useRef(false);
  const exitRef = useRef<(fast?: boolean) => void>(() => {});

  const cfg = portfolio.intro;

  /* الانتقال السينمائي إلى الموقع (Iris / Fade) */
  const exit = (fast = false) => {
    if (doneRef.current) return;
    doneRef.current = true;
    const el = irisRef.current;
    if (!el) {
      onDone();
      return;
    }
    const d = fast
      ? Math.min(cfg.exitTransition.duration, 0.55)
      : cfg.exitTransition.duration;
    if (cfg.exitTransition.type === "iris") {
      gsap.to(el, {
        clipPath: "circle(0% at 50% 50%)",
        duration: d,
        ease: "power2.inOut",
        onComplete: onDone,
      });
    } else {
      gsap.to(el, {
        opacity: 0,
        duration: d * 0.8,
        ease: "power1.inOut",
        onComplete: onDone,
      });
    }
  };
  exitRef.current = exit;

  /* فحص وجود فيديو المقدمة */
  useEffect(() => {
    let live = true;
    const src = cfg.videoSrc;
    if (!src) {
      setMode("gsap");
      return;
    }
    fetch(src, { method: "HEAD", cache: "no-store" })
      .then((r) => {
        if (live) setMode(r.ok ? "video" : "gsap");
      })
      .catch(() => {
        if (live) setMode("gsap");
      });
    return () => {
      live = false;
    };
  }, [cfg.videoSrc]);

  /* افتتاحية البديل: خط زمني GSAP كامل */
  useEffect(() => {
    if (mode !== "gsap") return;
    const root = irisRef.current;
    if (!root) return;
    const q = (s: string) => root.querySelector(s) as HTMLElement | null;
    const orbB = q("[data-orb-blue]");
    const orbG = q("[data-orb-green]");
    const ringDash = q("[data-ring-dash]");
    const ringSolid = q("[data-ring-solid]");
    const logo = q("[data-intro-logo]");
    const name = q("[data-intro-name]");
    const sub = q("[data-intro-sub]");
    const prog = q("[data-intro-progress]");
    const D = cfg.duration;

    const tl = gsap.timeline();
    tl.fromTo(
      [orbB, orbG],
      { opacity: 0 },
      { opacity: 1, duration: 1.4, ease: "power1.out" },
      0
    )
      .fromTo(
        ringDash,
        { opacity: 0, rotate: -120 },
        { opacity: 0.9, rotate: 0, duration: D - 0.4, ease: "power1.inOut" },
        0
      )
      .fromTo(
        ringSolid,
        { opacity: 0, scale: 0.88 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
        0.2
      )
      .fromTo(
        logo,
        { clipPath: "circle(0% at 50% 50%)", scale: 1.18, opacity: 0 },
        {
          clipPath: "circle(75% at 50% 50%)",
          scale: 1,
          opacity: 1,
          duration: 1.6,
          ease: "power3.out",
        },
        0.45
      )
      .fromTo(
        name,
        { opacity: 0, letterSpacing: "0.9em" },
        { opacity: 1, letterSpacing: "0.42em", duration: 1, ease: "power2.out" },
        1.9
      )
      .fromTo(
        sub,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        2.35
      )
      .fromTo(
        prog,
        { scaleX: 0 },
        { scaleX: 1, duration: D - 0.6, ease: "none" },
        0.3
      )
      .to(root, { scale: 1.04, duration: D - 0.3, ease: "power1.in" }, 0.3)
      .call(() => exitRef.current(false), undefined, D);

    return () => {
      tl.kill();
      gsap.set(
        [orbB, orbG, ringDash, ringSolid, logo, name, sub, prog, root],
        { clearProps: "all" }
      );
    };
  }, [mode, cfg.duration]);

  /* أمان: إنهاء الفيديو إن تأخر */
  useEffect(() => {
    if (mode !== "video") return;
    const t = window.setTimeout(
      () => exitRef.current(false),
      (cfg.duration + 1.5) * 1000
    );
    return () => window.clearTimeout(t);
  }, [mode, cfg.duration]);

  return (
    <div
      ref={irisRef}
      className="fixed inset-0 z-[200] overflow-hidden"
      style={{
        background: "#05070b",
        clipPath: "circle(150% at 50% 50%)",
      }}
      aria-label="Cinematic intro"
    >
      {mode === "video" && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={cfg.videoSrc}
          autoPlay
          playsInline
          muted={!cfg.sound}
          preload="auto"
          onEnded={() => exitRef.current(false)}
        />
      )}

      {mode !== "video" && (
        <div className="absolute inset-0 flex items-center justify-center">
          {/* إضاءة زرقاء وخضراء ناعمة */}
          <div
            data-orb-blue
            className="absolute rounded-full"
            style={{
              width: "52vmin",
              height: "52vmin",
              left: "16%",
              top: "14%",
              background:
                "radial-gradient(circle, rgba(61,126,255,0.5), transparent 65%)",
              filter: "blur(60px)",
            }}
          />
          <div
            data-orb-green
            className="absolute rounded-full"
            style={{
              width: "46vmin",
              height: "46vmin",
              right: "14%",
              bottom: "10%",
              background:
                "radial-gradient(circle, rgba(47,245,159,0.4), transparent 65%)",
              filter: "blur(70px)",
            }}
          />

          <div className="relative flex flex-col items-center">
            <div
              className="relative grid place-items-center"
              style={{
                width: "min(58vmin, 460px)",
                height: "min(58vmin, 460px)",
              }}
            >
              {/* حلقة ذهبية متقطعة (من هوية الشعار) */}
              <svg
                data-ring-dash
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden
              >
                <circle
                  cx="50"
                  cy="50"
                  r="48.6"
                  stroke="#c9a96a"
                  strokeOpacity="0.55"
                  strokeWidth="0.5"
                  strokeDasharray="1.4 3.6"
                />
              </svg>
              <div
                data-ring-solid
                className="absolute inset-[4%] rounded-full"
                style={{ border: "1px solid rgba(140,170,220,0.35)" }}
              />
              <div
                className="absolute inset-[10%] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(61,126,255,0.16), rgba(5,7,11,0.5) 62%, transparent 78%)",
                }}
              />
              <img
                data-intro-logo
                src={cfg.logo}
                alt="SH Logo"
                className="relative w-[46%] select-none"
                style={{ filter: "drop-shadow(0 0 26px rgba(61,126,255,0.6))" }}
                draggable={false}
              />
            </div>

            <div
              data-intro-name
              className="mt-9 font-mono text-sm text-[#e8eef6] md:text-base"
              style={{ letterSpacing: "0.42em" }}
            >
              {portfolio.profile.fullName.toUpperCase()}
            </div>
            <div
              data-intro-sub
              className="mt-3 font-mono text-[10px] text-[#8794a9]"
              style={{ letterSpacing: "0.5em" }}
            >
              {portfolio.hero.kicker.toUpperCase()}
            </div>
          </div>

          {/* شريط تقدم المقدمة */}
          <div className="absolute bottom-10 left-1/2 h-px w-44 -translate-x-1/2 bg-[rgba(140,170,220,0.18)]">
            <div
              data-intro-progress
              className="h-full w-full origin-left"
              style={{
                background: "linear-gradient(90deg, #3d7eff, #2ff59f)",
                transform: "scaleX(0)",
              }}
            />
          </div>
        </div>
      )}

      {cfg.skippable && (
        <button
          onClick={() => exitRef.current(true)}
          className="absolute bottom-6 right-6 z-10 font-mono text-[10px] tracking-[0.32em] text-[#8794a9] transition-colors hover:text-[#e8eef6]"
        >
          {portfolio.ui.skipIntro} →
        </button>
      )}
    </div>
  );
}
