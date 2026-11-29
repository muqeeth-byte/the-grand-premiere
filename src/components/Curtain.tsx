import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import velvet from "@/assets/velvet-texture.jpg";

/* ───────── timing ───────── */
const DRAW_DELAY = 0.5; // beat of stillness after the tap
const DRAW_DURATION = 4.2; // curtains gathering to the sides
const DRAW_EASE = [0.5, 0, 0.3, 1] as const; // slow start, long glide, soft landing

const GOLD = "linear-gradient(180deg,#f6e3a1 0%,#d4a94a 38%,#8f6a1f 72%,#c99a3c 100%)";

/* scalloped valance edge, drawn as a repeating mask so it scales on any screen */
const scallopTile = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 64' preserveAspectRatio='none'><path d='M0 0H100V30C100 50 78 64 50 64C22 64 0 50 0 30Z'/></svg>",
);
const scallopMask: CSSProperties = {
  WebkitMaskImage: `url("data:image/svg+xml,${scallopTile}")`,
  maskImage: `url("data:image/svg+xml,${scallopTile}")`,
  WebkitMaskSize: "clamp(96px, 11vw, 190px) 100%",
  maskSize: "clamp(96px, 11vw, 190px) 100%",
  WebkitMaskRepeat: "repeat-x",
  maskRepeat: "repeat-x",
  WebkitMaskPosition: "center top",
  maskPosition: "center top",
};

/**
 * One half of the curtain. It is a window onto a single continuous velvet image
 * (inner layer = 200% of the half = full screen width), so both halves always line up.
 * Opening compresses the fabric toward the screen edge, like real curtains bunching up.
 */
function CurtainHalf({
  side,
  open,
  reduce,
  onDone,
}: {
  side: "left" | "right";
  open: boolean;
  reduce: boolean;
  onDone?: () => void;
}) {
  const isLeft = side === "left";
  const edge: CSSProperties = isLeft ? { left: 0 } : { right: 0 };

  return (
    <motion.div
      className="absolute inset-y-0 w-1/2 overflow-hidden"
      style={{
        ...edge,
        transformOrigin: isLeft ? "left center" : "right center",
        backgroundColor: "#2a0508",
        willChange: "transform",
      }}
      initial={{ scaleX: 1, x: 0, opacity: 1 }}
      animate={
        reduce
          ? { opacity: open ? 0 : 1 }
          : { scaleX: open ? 0.1 : 1, x: open ? (isLeft ? "-5%" : "5%") : 0 }
      }
      transition={
        reduce
          ? { duration: 0.8 }
          : { duration: DRAW_DURATION, delay: open ? DRAW_DELAY : 0, ease: DRAW_EASE }
      }
      onAnimationComplete={() => {
        if (open) onDone?.();
      }}
    >
      <div
        className="absolute inset-y-0 w-[200%]"
        style={{
          ...edge,
          backgroundImage: `url(${velvet})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* depth: darker at top, bottom and where the two halves meet */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,.5), transparent 22%),
            linear-gradient(to top, rgba(0,0,0,.5), transparent 18%),
            linear-gradient(to ${isLeft ? "left" : "right"}, rgba(0,0,0,.55), transparent 16%)`,
        }}
      />
      {/* gathered fabric is denser and darker */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: open ? 0.55 : 0 }}
          transition={{ duration: DRAW_DURATION, delay: open ? DRAW_DELAY : 0, ease: DRAW_EASE }}
        />
      )}
    </motion.div>
  );
}

export function Curtain({ open, onOpen }: { open: boolean; onOpen?: () => void }) {
  const reduce = useReducedMotion() ?? false;
  const [exiting, setExiting] = useState(false); // gathered drapes fade away at the end
  const [done, setDone] = useState(false);

  // keep the page still behind the curtain until it is opened
  useEffect(() => {
    if (open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  if (done) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      style={{ backgroundColor: open ? "transparent" : "#0b0203" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: exiting ? 1 : 1.2, ease: "easeOut" }}
      onAnimationComplete={() => {
        if (exiting) setDone(true);
      }}
    >
      {/* warm stage light spilling through the opening */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="absolute inset-0"
          style={{
            mixBlendMode: "screen",
            background:
              "radial-gradient(ellipse 60% 75% at 50% 55%, rgba(255,214,140,.55), rgba(255,170,80,.16) 40%, transparent 70%)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: open ? [0, 1, 0] : 0 }}
          transition={{ duration: DRAW_DURATION + 0.4, delay: open ? DRAW_DELAY : 0, times: [0, 0.4, 1], ease: "easeInOut" }}
        />
      )}

      <CurtainHalf side="left" open={open} reduce={reduce} />
      <CurtainHalf side="right" open={open} reduce={reduce} onDone={() => setExiting(true)} />

      {/* slow sheen drifting across the velvet while it waits */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="absolute inset-y-0 z-10 w-1/3 -skew-x-12"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,210,150,.07), transparent)" }}
          initial={{ x: "-120%", opacity: 1 }}
          animate={open ? { opacity: 0 } : { x: ["-120%", "420%"] }}
          transition={
            open
              ? { duration: 0.4 }
              : { duration: 5.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.5 }
          }
        />
      )}

      {/* scalloped velvet valance with gold trim */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 z-20"
        style={{ filter: "drop-shadow(0 14px 16px rgba(0,0,0,.65))" }}
        initial={{ y: 0, opacity: 1 }}
        animate={
          reduce ? { opacity: open ? 0 : 1 } : { y: open ? "-118%" : 0 }
        }
        transition={
          reduce
            ? { duration: 0.8 }
            : { duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: open ? DRAW_DELAY + 1.2 : 0 }
        }
      >
        <div
          className="absolute inset-x-0 top-0 h-[78px] sm:h-[96px]"
          style={{ ...scallopMask, background: GOLD }}
        />
        <div
          className="relative h-[66px] sm:h-[82px]"
          style={{
            ...scallopMask,
            backgroundImage: `linear-gradient(rgba(0,0,0,.1), rgba(0,0,0,.5)),
              repeating-linear-gradient(90deg, #7a0f1c 0, #b01c2e 20px, #6a0c18 42px, #8f1526 64px, #7a0f1c 84px)`,
          }}
        />
        <div className="absolute inset-x-0 top-0 h-2" style={{ background: GOLD }} />
      </motion.div>

      {/* entry screen */}
      {onOpen && (
        <motion.div
          className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
          style={{ pointerEvents: open ? "none" : "auto" }}
          initial={{ opacity: 0, y: 14 }}
          animate={
            open
              ? { opacity: 0, scale: 1.06, filter: "blur(6px)" }
              : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
          }
          transition={
            open
              ? { duration: 0.7, ease: "easeIn" }
              : { duration: 1.2, delay: 0.9, ease: "easeOut" }
          }
        >
          <div
            aria-hidden
            className="absolute h-[340px] w-[min(92vw,560px)]"
            style={{ background: "radial-gradient(closest-side, rgba(10,2,3,.7), transparent)" }}
          />
          <p className="relative font-display text-[10px] uppercase tracking-[0.5em] text-gold/90 sm:text-xs">
            You are cordially invited
          </p>
          <p className="relative mt-2 font-script text-7xl leading-none text-gold-gradient sm:text-8xl">
            A <span className="text-4xl sm:text-5xl">&amp;</span> S
          </p>
          <div aria-hidden className="relative mt-5 h-px w-28 bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

          <div className="relative mt-8">
            <button
              type="button"
              onClick={onOpen}
              className="group relative overflow-hidden rounded-full border border-gold/70 bg-black/30 px-10 py-3.5 font-display text-xs uppercase tracking-[0.4em] text-gold backdrop-blur-sm transition-colors duration-500 hover:bg-gold hover:text-burgundy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm"
            >
              <span className="relative z-10">Raise the Curtain</span>
              <span
                aria-hidden
                className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-[300%]"
              />
            </button>
            {!reduce && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-full border border-gold/50"
                animate={{ scale: [1, 1.18], opacity: [0.6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
              />
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
