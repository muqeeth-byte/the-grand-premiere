import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const WEDDING_STARTS_AT = "2026-12-13T18:00:00+05:30";
const TARGET = new Date(WEDDING_STARTS_AT).getTime();

function calculateTimeLeft() {
  const difference = Math.max(0, TARGET - Date.now());
  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const interval = window.setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units: Array<[string, number]> = [
    ["Days", timeLeft.days],
    ["Hours", timeLeft.hours],
    ["Minutes", timeLeft.minutes],
    ["Seconds", timeLeft.seconds],
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4" aria-label="Countdown to the wedding ceremony">
      {units.map(([label, value], index) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
          className="border border-primary/30 bg-background/65 px-2 py-3 text-center backdrop-blur-sm sm:px-4 sm:py-4"
        >
          <div className="font-display text-2xl text-primary sm:text-4xl">
            {String(value).padStart(2, "0")}
          </div>
          <div className="mt-1 font-display text-[9px] uppercase text-foreground/75 sm:text-[10px]">
            {label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
