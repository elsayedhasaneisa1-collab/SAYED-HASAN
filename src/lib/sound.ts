/* مؤثرات صوتية اختيارية (WebAudio) — تُفعَّل من ملف الإعدادات فقط */
import { portfolio } from "../config/portfolio.config";

let ctx: AudioContext | null = null;

function ensureCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctx = new AC();
    } catch {
      return null;
    }
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function playBlip(kind: "hover" | "click") {
  const s = portfolio.effects.sound;
  if (!s.enabled) return;
  const ac = ensureCtx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(kind === "click" ? 560 : 420, ac.currentTime);
  osc.frequency.exponentialRampToValueAtTime(
    kind === "click" ? 840 : 500,
    ac.currentTime + 0.08
  );
  gain.gain.setValueAtTime(0.0001, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(s.volume, ac.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.13);
  osc.connect(gain).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + 0.15);
}
