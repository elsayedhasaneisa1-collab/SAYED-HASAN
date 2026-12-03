/* عناصر الكشف عند التمرير — Text Reveal عبر قناع (Line Mask) */
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { speed } from "../lib/env";
import { cn } from "../utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.75 / speed(), delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

interface MaskTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/** سطر نص يُكشف من خلف قناع — تأثير Text Reveal السينمائي */
export function MaskText({ text, className, delay = 0 }: MaskTextProps) {
  return (
    <span className={cn("block overflow-hidden", className)}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "115%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 1 / speed(), delay, ease: EASE }}
      >
        {text}
      </motion.span>
    </span>
  );
}
