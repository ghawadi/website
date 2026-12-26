import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

/** A soft spotlight that trails the pointer on desktop for an atmospheric, filmic feel. */
export function AmbientGlow() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const springX = useSpring(x, { stiffness: 90, damping: 22, mass: 0.7 });
  const springY = useSpring(y, { stiffness: 90, damping: 22, mass: 0.7 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduce.matches) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [x, y]);

  return (
    <motion.div
      className="ambient-glow"
      style={{ x: springX, y: springY }}
      aria-hidden="true"
    />
  );
}
