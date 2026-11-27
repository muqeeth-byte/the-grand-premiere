import { motion, useReducedMotion } from "framer-motion";
import velvet from "@/assets/velvet-texture.jpg";

export function Curtain({ open }: { open: boolean }) {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0.2 : 2.7;

  return (
    <div className="curtain-perspective pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <motion.div
        initial={{ x: 0, rotateY: 0 }}
        animate={{ x: open ? "-102%" : 0, rotateY: open ? -48 : 0 }}
        transition={{ duration, ease: [0.83, 0, 0.17, 1] }}
        className="curtain-panel curtain-left absolute inset-y-0 left-0 w-1/2"
        style={{ backgroundImage: `url(${velvet})`, backgroundPosition: "left center" }}
      />
      <motion.div
        initial={{ x: 0, rotateY: 0 }}
        animate={{ x: open ? "102%" : 0, rotateY: open ? 48 : 0 }}
        transition={{ duration, ease: [0.83, 0, 0.17, 1] }}
        className="curtain-panel curtain-right absolute inset-y-0 right-0 w-1/2"
        style={{ backgroundImage: `url(${velvet})`, backgroundPosition: "right center" }}
      />
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: open ? "-105%" : 0 }}
        transition={{ duration: reduceMotion ? 0.2 : 1.9, ease: "easeInOut", delay: open && !reduceMotion ? 0.55 : 0 }}
        className="curtain-valance absolute inset-x-0 top-0"
      />
    </div>
  );
}
