/* ═══════════════════════════════════════════════════════════════
   صفحة المشروع الكاملة — انتقال Morphing دائري (clip-path)،
   معرض صور مصغر، التقنيات، وروابط الموقع و GitHub
═══════════════════════════════════════════════════════════════ */
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio, type Project } from "../config/portfolio.config";
import { startScroll, stopScroll } from "../lib/lenis";
import { cn } from "../utils/cn";
import BrandIcon from "./BrandIcon";
import Magnetic from "./Magnetic";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [project]);

  /* ESC للإغلاق */
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  /* قفل التمرير */
  useEffect(() => {
    if (project) {
      stopScroll();
      document.body.style.overflow = "hidden";
    } else {
      startScroll();
      document.body.style.overflow = "";
    }
    return () => {
      startScroll();
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[150]"
          initial={{ clipPath: "circle(0px at 50% 50%)" }}
          animate={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{ clipPath: "circle(0px at 50% 50%)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* خلفية */}
          <div
            className="absolute inset-0 backdrop-blur-md"
            style={{ background: "rgba(2,4,8,0.82)" }}
            onClick={onClose}
          />

          {/* زر الإغلاق */}
          <button
            onClick={onClose}
            aria-label="Close project"
            className="absolute right-5 top-5 z-20 grid h-11 w-11 place-items-center rounded-full border border-line bg-soft text-dim transition-colors hover:border-primary/60 hover:text-ink"
          >
            <X className="h-4.5 w-4.5" />
          </button>

          {/* المحتوى */}
          <div className="absolute inset-0 overflow-y-auto px-4 py-8 md:px-10 md:py-12">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-line bg-soft"
            >
              <div className="grid md:grid-cols-2">
                {/* الوسائط */}
                <div className="relative bg-canvas">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={imgIdx}
                      src={project.gallery[imgIdx] ?? project.image}
                      alt={project.name}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="aspect-[4/3] h-full w-full object-cover md:aspect-auto md:min-h-[480px]"
                    />
                  </AnimatePresence>

                  {/* صور مصغرة */}
                  {project.gallery.length > 1 && (
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      {project.gallery.map((g, i) => (
                        <button
                          key={i}
                          onClick={() => setImgIdx(i)}
                          aria-label={`View image ${i + 1}`}
                          className={cn(
                            "h-14 w-20 overflow-hidden rounded border-2 transition-all",
                            imgIdx === i
                              ? "border-white"
                              : "border-transparent opacity-55 hover:opacity-100"
                          )}
                        >
                          <img
                            src={g}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* المعلومات */}
                <div className="p-7 md:p-10">
                  <div
                    className="font-mono text-[10px] uppercase tracking-[0.35em]"
                    style={{ color: project.accent }}
                  >
                    {project.category} — {project.year}
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-[15px] font-medium text-dim">
                    {project.tagline}
                  </p>

                  <div className="mt-6 space-y-4 text-sm leading-relaxed text-dim">
                    <p className="text-ink/90">{project.description}</p>
                    <p>{project.details}</p>
                  </div>

                  {/* التقنيات */}
                  <div className="mt-7">
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-dim">
                      Tech Stack
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.techs.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-dim"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* الروابط */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Magnetic>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="glow-primary flex items-center gap-2.5 rounded-full bg-primary px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-canvas transition-colors hover:brightness-110"
                      >
                        {portfolio.ui.liveDemo}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Magnetic>
                    <Magnetic>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2.5 rounded-full border border-line px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-primary/60 hover:bg-primary/5"
                      >
                        {portfolio.ui.sourceCode}
                        <BrandIcon id="github" className="h-3.5 w-3.5" />
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
