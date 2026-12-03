/* الخبرات — خط زمني متوهج */
import { portfolio, type SectionConfig } from "../config/portfolio.config";
import SectionShell from "../components/SectionShell";
import { Reveal } from "../components/Reveal";

interface ExperienceProps {
  section: SectionConfig;
  index: number;
}

export default function Experience({ section, index }: ExperienceProps) {
  const items = portfolio.experience;

  return (
    <SectionShell section={section} index={index}>
      <div className="relative max-w-3xl border-l border-line pl-8 md:pl-12">
        {/* الخط المتوهج */}
        <span
          className="absolute -left-px top-0 h-full w-px"
          style={{
            background:
              "linear-gradient(to bottom, var(--c-primary), color-mix(in srgb, var(--c-primary) 35%, transparent), transparent)",
          }}
        />

        <div className="space-y-14">
          {items.map((e, i) => (
            <Reveal key={e.period} delay={i * 0.05} className="relative">
              {/* النقطة */}
              <span className="absolute -left-[41px] top-1 grid h-[18px] w-[18px] place-items-center rounded-full border border-primary bg-canvas md:-left-[55px]">
                <span
                  className={
                    e.current
                      ? "animate-pulse-dot h-[7px] w-[7px] rounded-full bg-accent"
                      : "h-[7px] w-[7px] rounded-full bg-primary/60"
                  }
                />
              </span>

              <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
                {e.period}
              </div>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-display text-2xl font-semibold tracking-tight md:text-[1.7rem]">
                  {e.role}
                </h3>
                <span className="text-sm font-medium text-dim">
                  {e.company} · {e.location}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-dim">
                {e.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {e.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-[13px] leading-relaxed text-dim"
                  >
                    <span className="mt-0.5 font-mono text-primary">+</span>
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
