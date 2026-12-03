/* شريط التنقل + القائمة الكاملة للموبايل + تبديل الوضع */
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio } from "../config/portfolio.config";
import { scrollToSection } from "../lib/lenis";
import { playBlip } from "../lib/sound";
import { cn } from "../utils/cn";
import BrandIcon from "./BrandIcon";
import Magnetic from "./Magnetic";
import type { ThemeMode } from "../lib/theme";
import type { SectionId } from "../config/portfolio.config";

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
  scrolled: boolean;
}

export default function Navbar({
  theme,
  onToggleTheme,
  activeSection,
  scrolled,
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const navSections = portfolio.sections.filter((s) => s.enabled && s.id !== "home");

  const go = (id: SectionId) => {
    setOpen(false);
    playBlip("click");
    scrollToSection(id, 76);
  };

  /* قفل التمرير عند فتح قائمة الموبايل */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "themed fixed inset-x-0 top-0 z-[80] transition-all duration-500",
          scrolled ? "glass border-b border-line" : "border-b border-transparent"
        )}
      >
        <nav className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-6 md:px-10">
          {/* الشعار + الاسم */}
          <button
            onClick={() => go("home")}
            className="group flex items-center gap-3"
            aria-label="Back to top"
          >
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line bg-soft transition-colors group-hover:border-primary/50">
              <img
                src={portfolio.profile.logo}
                alt="SH"
                className="h-9 w-9 rounded-full object-cover"
              />
            </span>
            <span className="hidden font-mono text-xs tracking-[0.25em] text-dim transition-colors group-hover:text-ink sm:block">
              {portfolio.profile.fullName.toUpperCase()}
            </span>
          </button>

          {/* روابط سطح المكتب */}
          <div className="hidden items-center gap-1 lg:flex">
            {navSections.map((s, i) => (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                className={cn(
                  "group relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors",
                  activeSection === s.id ? "text-ink" : "text-dim hover:text-ink"
                )}
              >
                <span className="mr-1.5 text-primary/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.label}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300",
                    activeSection === s.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* تبديل الوضع */}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line text-dim transition-colors hover:border-primary/50 hover:text-ink"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ y: 14, opacity: 0, rotate: -90 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -14, opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.3 }}
                  className="grid place-items-center"
                >
                  {theme === "dark" ? (
                    <Moon className="h-4 w-4" />
                  ) : (
                    <Sun className="h-4 w-4" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <Magnetic className="hidden md:block">
              <button
                onClick={() => go("contact")}
                className="glow-primary rounded-full bg-primary px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-canvas transition-transform hover:scale-[1.03]"
              >
                {portfolio.ui.navCta}
              </button>
            </Magnetic>

            {/* زر القائمة للموبايل */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink lg:hidden"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </nav>
      </header>

      {/* قائمة الموبايل الكاملة */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[120] flex flex-col bg-canvas/95 backdrop-blur-xl"
          >
            <div className="flex h-[68px] items-center justify-between px-6">
              <span className="font-mono text-xs tracking-[0.25em] text-dim">
                {portfolio.profile.fullName.toUpperCase()}
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-line"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-8">
              {navSections.map((s, i) => (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                  onClick={() => go(s.id)}
                  className="group flex items-baseline gap-4 border-b border-line py-4 text-left"
                >
                  <span className="font-mono text-xs text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-4xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-2">
                    {s.label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex items-center justify-between px-8 pb-10">
              <div className="flex gap-3">
                {portfolio.profile.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-dim transition-colors hover:border-primary/60 hover:text-ink"
                  >
                    <BrandIcon id={s.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-dim">
                {portfolio.profile.email}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
