import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
};

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Scroll-triggered fade/slide reveal used for cards, copy and controls. */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  duration = 0.85,
  once = true,
  amount = 0.2,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
