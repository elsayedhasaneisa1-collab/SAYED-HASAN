/* دوال مساعدة لقراءة حالة الجهاز والتفضيلات من ملف الإعدادات */
import { portfolio } from "../config/portfolio.config";

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function isTouchDevice(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
  );
}

export function isLowEndDevice(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (
    (navigator.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4
  );
}

/** معامل سرعة الأنيميشن من الإعدادات */
export const speed = () => portfolio.effects.animationSpeed;

/** هل الأنيميشن مفعّل (من الإعدادات + تفضيل المستخدم)؟ */
export function animationsEnabled(): boolean {
  return portfolio.effects.animations && !prefersReducedMotion();
}

/** عدد جسيمات الخلفية حسب الكثافة المضافة والأداء */
export function particleCount(): number {
  const base: Record<string, number> = { low: 250, medium: 600, high: 1100 };
  const density = base[portfolio.effects.particleDensity] ?? 600;
  return isLowEndDevice() ? portfolio.effects.lowEnd.particles : density;
}

/** هل الخلفية ثلاثية الأبعاد مفعّلة على هذا الجهاز؟ */
export function threeEnabled(): boolean {
  const e = portfolio.effects;
  if (!e.animations || !e.threeBackground || prefersReducedMotion()) return false;
  if (isLowEndDevice() && e.lowEnd.disableThree) return false;
  return true;
}
