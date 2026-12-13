import { motion, useReducedMotion } from "framer-motion";
import { useLocation, useOutlet } from "react-router-dom";

/**
 * Lightweight enter transition for each route. The outlet mounts immediately so
 * anchor links and hash destinations are available without an exit delay.
 */
export function PageTransition() {
  const location = useLocation();
  const outlet = useOutlet();
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      key={location.pathname}
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {outlet}
    </motion.div>
  );
}
