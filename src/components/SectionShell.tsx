/* هيكل موحّد للأقسام — العنوان والوصف يأتان من ملف الإعدادات */
import type { ReactNode } from "react";
import type { SectionConfig } from "../config/portfolio.config";
import { MaskText, Reveal } from "./Reveal";

interface SectionShellProps {
  section: SectionConfig;
  /** رقم القسم (يُحسب تلقائياً من الترتيب) */
  index: number;
  children: ReactNode;
}

export default function SectionShell({
  section,
  index,
  children,
}: SectionShellProps) {
  const num = String(index).padStart(2, "0");

  return (
    <section
      id={section.id}
      className="relative scroll-mt-20 px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 md:mb-16">
          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.35em] text-dim md:text-[11px]">
            <span className="text-primary">{num} /</span>
            <span>{section.eyebrow ?? section.label}</span>
            <span className="hidden h-px flex-1 bg-line sm:block" />
          </div>
          <h2
            className="mt-5 font-display font-semibold leading-[1.04] tracking-tight"
            style={{ fontSize: "var(--fs-section)" }}
          >
            <MaskText text={section.heading ?? section.label} delay={0.08} />
          </h2>
          {section.description && (
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-dim">
              {section.description}
            </p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
