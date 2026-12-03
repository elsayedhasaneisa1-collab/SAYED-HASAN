/* ═══════════════════════════════════════════════════════════════
   معرض المشاريع — بطاقات متباينة مع 3D Tilt، تصنيفات،
   وفتح سينمائي داخل Modal
═══════════════════════════════════════════════════════════════ */
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import {
  portfolio,
  type Project,
  type SectionConfig,
} from "../config/portfolio.config";
import { animationsEnabled, isTouchDevice, speed } from "../lib/env";
import SectionShell from "../components/SectionShell";
import ProjectModal from "../components/ProjectModal";
import { cn } from "../utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

const TILT = animationsEnabled() && !isTouchDevice();

/* ── بطاقة مشروع مع 3D Tilt ── */
function ProjectCard({
  project,
  num,
  wide,
  onOpen,
}: {
  project: Project;
  num: string;
  wide: boolean;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 170, damping: 18 });
  const sry = useSpring(ry, { stiffness: 170, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    if (!TILT || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 7);
    rx.set(-py * 7);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const aspect = wide
    ? "aspect-[16/9] md:aspect-[21/10]"
    : "aspect-[16/10]";

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className="h-full will-change-transform"
    >
      <button
        onClick={onOpen}
        data-cursor
        className="group block w-full text-left"
      >
        <div className="relative overflow-hidden rounded-md border border-line bg-surface">
          <div className={cn("relative overflow-hidden", aspect)}>
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div
              className="absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-25"
              style={{
                background:
                  "linear-gradient(to top, rgba(5,7,11,0.8), transparent 50%)",
              }}
            />
            {/* إطار بلون المشروع عند التحويم */}
            <div
              className="pointer-events-none absolute inset-0 rounded-md border-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ borderColor: project.accent }}
            />
            {/* رقم + تصنيف */}
            <span className="absolute left-4 top-4 font-mono text-[11px] tracking-[0.3em] text-white/80">
              {num}
            </span>
            <span
              className="absolute right-4 top-4 rounded-full border px-3 py-1 font-mono text-[9px] uppercase tracking-[0.25em]"
              style={{
                color: project.accent,
                borderColor: `${project.accent}66`,
                background: "rgba(5,7,11,0.55)",
                backdropFilter: "blur(6px)",
              }}
            >
              {project.category}
            </span>
            {/* سهم */}
            <span
              className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-3 place-items-center rounded-full opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
              style={{ background: project.accent, color: "#05070b" }}
            >
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4 px-0.5">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-primary">
              {project.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-dim">
              {project.tagline}
            </p>
          </div>
          <span className="mt-1 font-mono text-[11px] tracking-[0.2em] text-dim">
            {project.year}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 px-0.5">
          {project.techs.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-dim transition-colors group-hover:border-line group-hover:text-dim"
            >
              {t}
            </span>
          ))}
        </div>
      </button>
    </motion.div>
  );
}

/* ── القسم ── */
interface ProjectsProps {
  section: SectionConfig;
  index: number;
}

export default function Projects({ section, index }: ProjectsProps) {
  const all = portfolio.projects
    .filter((p) => p.visible)
    .sort((a, b) => a.order - b.order);

  const cats = ["All", ...Array.from(new Set(all.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState<Project | null>(null);

  const shown = cat === "All" ? all : all.filter((p) => p.category === cat);

  return (
    <SectionShell section={section} index={index}>
      {/* التصنيفات */}
      <div className="mb-10 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300",
              cat === c
                ? "border-primary bg-primary/10 text-ink"
                : "border-line text-dim hover:border-primary/40 hover:text-ink"
            )}
          >
            {c === "All" ? portfolio.ui.all : c}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-x-6 gap-y-14 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => {
            const isFull = cat === "All" && i === 0;
            const wide = isFull || i % 2 === 0;
            return (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55 / speed(), ease: EASE }}
                className={cn(
                  isFull ? "md:col-span-12" : wide ? "md:col-span-7" : "md:col-span-5"
                )}
              >
                <ProjectCard
                  project={p}
                  num={String(p.order).padStart(2, "0")}
                  wide={wide}
                  onOpen={() => setActive(p)}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </SectionShell>
  );
}
