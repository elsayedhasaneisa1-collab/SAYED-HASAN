/* About Me — صورة بروفايل بإطار هندسي + إحصائيات بعدّاد */
import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { portfolio, type SectionConfig } from "../config/portfolio.config";
import { speed } from "../lib/env";
import SectionShell from "../components/SectionShell";
import { Reveal } from "../components/Reveal";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, value, {
      duration: 1.8 / speed(),
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  );
}

interface AboutProps {
  section: SectionConfig;
  index: number;
}

export default function About({ section, index }: AboutProps) {
  const a = portfolio.about;
  const p = portfolio.profile;

  return (
    <SectionShell section={section} index={index}>
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* الصورة */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="group relative" data-cursor>
              {/* أقواس زوايا */}
              <span className="absolute -left-2 -top-2 h-7 w-7 border-l-2 border-t-2 border-primary/70" />
              <span className="absolute -right-2 -top-2 h-7 w-7 border-r-2 border-t-2 border-primary/70" />
              <span className="absolute -bottom-2 -left-2 h-7 w-7 border-b-2 border-l-2 border-primary/70" />
              <span className="absolute -bottom-2 -right-2 h-7 w-7 border-b-2 border-r-2 border-primary/70" />

              <div className="relative overflow-hidden rounded-md border border-line bg-surface">
                <img
                  src={p.avatar}
                  alt={p.fullName}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
                <div
                  className="absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-20"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(5,7,11,0.75), transparent 45%)",
                  }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-dim">
                <span>{p.fullName}</span>
                <span className="text-primary">{p.initials} — {p.role.split(" & ")[0]}</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* النص */}
        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <p className="font-display text-xl font-medium leading-snug tracking-tight md:text-2xl">
              {a.intro}
            </p>
          </Reveal>

          <div className="mt-7 space-y-5">
            {a.paragraphs.map((para, i) => (
              <Reveal key={i} delay={0.15 + i * 0.08}>
                <p className="text-[15px] leading-relaxed text-dim">{para}</p>
              </Reveal>
            ))}
          </div>

          {/* حقائق */}
          <Reveal delay={0.3} className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-8">
            {a.facts.map((f) => (
              <div key={f.key}>
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-dim">
                  {f.key}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-ink">{f.value}</div>
              </div>
            ))}
          </Reveal>

          {/* إحصائيات */}
          <Reveal delay={0.4} className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {a.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
                  <span className="text-primary">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </span>
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-dim">
                  {s.label}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
