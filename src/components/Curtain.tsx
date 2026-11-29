import { motion } from "framer-motion";
import velvet from "@/assets/velvet-texture.jpg";

const CURTAIN_TRANSITION = { duration: 2.4, ease: [0.83, 0, 0.17, 1] } as const;

function CurtainHalf({ side, open }: { side: "left" | "right"; open: boolean }) {
  const isLeft = side === "left";
  return (
    <motion.div
      initial={{ x: 0 }}
      animate={{ x: open ? (isLeft ? "-100%" : "100%") : 0 }}
      transition={CURTAIN_TRANSITION}
      className="absolute inset-y-0 w-1/2 overflow-hidden"
      style={{ [side]: 0 }}
    >
      <div
        className="absolute inset-y-0 w-[200%]"
        style={{
          [side]: 0,
          backgroundImage: `url(${velvet})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          boxShadow: isLeft
            ? "inset -30px 0 60px rgba(0,0,0,0.45)"
            : "inset 30px 0 60px rgba(0,0,0,0.45)",
        }}
      />
    </motion.div>
  );
}

export function Curtain({ open }: { open: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      <CurtainHalf side="left" open={open} />
      <CurtainHalf side="right" open={open} />

      <motion.div
        initial={{ y: 0 }}
        animate={{ y: open ? "-100%" : 0 }}
        transition={{ duration: 1.8, ease: "easeInOut", delay: open ? 0.5 : 0 }}
        className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-gold via-gold-dark to-gold-dark shadow-[0_10px_25px_rgba(0,0,0,0.7)] sm:h-12"
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-gold/60" />
      </motion.div>
    </div>
  );
}
