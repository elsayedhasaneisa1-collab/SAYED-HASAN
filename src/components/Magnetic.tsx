/* زر/عنصر مغناطيسي — يتبع الماوس داخل نطاقه ويعود بنعومة */
import { useRef, type CSSProperties, type ReactNode } from "react";
import { portfolio } from "../config/portfolio.config";
import { isTouchDevice, prefersReducedMotion } from "../lib/env";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
  style?: CSSProperties;
}

export default function Magnetic({
  children,
  strength = 0.35,
  className,
  style,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled =
    portfolio.effects.magneticButtons &&
    portfolio.effects.animations &&
    !isTouchDevice() &&
    !prefersReducedMotion();

  const onMove = (e: React.MouseEvent) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    ref.current.style.transform = `translate(${x * strength}px, ${
      y * strength
    }px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{
        ...style,
        transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
        display: "inline-block",
      }}
    >
      {children}
    </div>
  );
}
