/* المهارات — مجمّعة حسب التصنيف من ملف الإعدادات */
import {
  Box,
  Camera,
  Code2,
  Gauge,
  Globe,
  Layers,
  LayoutGrid,
  PenTool,
  Server,
  Zap,
} from "lucide-react";
import {
  portfolio,
  type SectionConfig,
  type Skill,
  type SkillIcon,
} from "../config/portfolio.config";
import SectionShell from "../components/SectionShell";
import { Reveal } from "../components/Reveal";

const iconMap: Record<SkillIcon, typeof Code2> = {
  code: Code2,
  layers: Layers,
  box: Box,
  zap: Zap,
  layout: LayoutGrid,
  pen: PenTool,
  gauge: Gauge,
  server: Server,
  camera: Camera,
  globe: Globe,
};

interface SkillsProps {
  section: SectionConfig;
  index: number;
}

export default function Skills({ section, index }: SkillsProps) {
  const sorted = portfolio.skills
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order);

  const groups = new Map<string, Skill[]>();
  for (const s of sorted) {
    const arr = groups.get(s.category) ?? [];
    arr.push(s);
    groups.set(s.category, arr);
  }

  let cardNum = 0;

  return (
    <SectionShell section={section} index={index}>
      <div className="space-y-14">
        {Array.from(groups.entries()).map(([category, items]) => (
          <div key={category}>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-primary">
                {category}
              </span>
              <span className="h-px flex-1 bg-line" />
              <span className="font-mono text-[10px] tracking-[0.25em] text-dim">
                {items.length} {items.length === 1 ? "SKILL" : "SKILLS"}
              </span>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((skill) => {
                cardNum += 1;
                const Icon = iconMap[skill.icon];
                const n = cardNum;
                return (
                  <Reveal key={skill.name} delay={(n % 3) * 0.07}>
                    <div
                      data-cursor
                      className="group relative h-full overflow-hidden rounded-md border border-line bg-surface/40 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface/70"
                    >
                      <span className="absolute right-4 top-4 font-mono text-[10px] tracking-[0.2em] text-dim/50 transition-colors group-hover:text-primary">
                        {String(n).padStart(2, "0")}
                      </span>
                      <span className="grid h-11 w-11 place-items-center rounded-md border border-line text-primary transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-[0_0_24px_-6px_var(--glow-blue)]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <h3 className="mt-4 text-[15px] font-bold tracking-tight">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-dim">
                        {skill.description}
                      </p>
                      <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-x-100" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
