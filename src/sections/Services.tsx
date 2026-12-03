/* الخدمات — صفوف تحريرية مع مسح خلفي عند التحويم */
import { ArrowRight, Box, Code2, PenTool, Zap } from "lucide-react";
import {
  portfolio,
  type SectionConfig,
  type ServiceIcon,
} from "../config/portfolio.config";
import SectionShell from "../components/SectionShell";
import { Reveal } from "../components/Reveal";

const iconMap: Record<ServiceIcon, typeof Code2> = {
  code: Code2,
  box: Box,
  zap: Zap,
  pen: PenTool,
};

interface ServicesProps {
  section: SectionConfig;
  index: number;
}

export default function Services({ section, index }: ServicesProps) {
  const services = portfolio.services;

  return (
    <SectionShell section={section} index={index}>
      <div className="border-t border-line">
        {services.map((s, i) => {
          const Icon = iconMap[s.icon];
          return (
            <Reveal key={s.id} delay={i * 0.05}>
              <div
                data-cursor
                className="group relative grid gap-4 overflow-hidden border-b border-line px-3 py-8 md:grid-cols-12 md:items-center md:gap-6 md:px-4 md:py-10"
              >
                {/* المسح الخلفي */}
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-surface/60 transition-transform duration-500 ease-out group-hover:scale-y-100" />

                <div className="relative font-mono text-sm text-dim transition-colors duration-300 group-hover:text-primary md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="relative flex items-center gap-4 md:col-span-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-line text-primary transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-[0_0_24px_-6px_var(--glow-blue)]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
                    {s.name}
                  </h3>
                </div>

                <p className="relative text-sm leading-relaxed text-dim md:col-span-4">
                  {s.description}
                </p>

                <div className="relative flex flex-col gap-1.5 md:col-span-3">
                  {s.deliverables.map((d) => (
                    <span
                      key={d}
                      className="font-mono text-[10px] tracking-[0.12em] text-dim/80"
                    >
                      — {d}
                    </span>
                  ))}
                </div>

                <ArrowRight
                  className="absolute right-5 top-1/2 hidden h-5 w-5 -translate-x-3 -translate-y-1/2 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 lg:block"
                  aria-hidden
                />
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
