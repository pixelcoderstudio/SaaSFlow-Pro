import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** A subtle reading-position indicator shown while scrolling the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: reducedMotion ? 400 : 140,
    damping: reducedMotion ? 40 : 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-[linear-gradient(90deg,#8b5cf6,#a855f7_45%,#22d3ee)] shadow-[0_0_14px_rgba(139,92,246,0.7)]"
    />
  );
}
