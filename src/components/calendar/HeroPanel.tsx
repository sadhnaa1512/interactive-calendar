import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { monthImages } from "@/data/month-images";

type HeroPanelProps = {
  currentMonth: Date;
  direction: number;
};

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Page-flip style variants
const flipVariants = {
  enter: (dir: number) => ({
    rotateY: dir > 0 ? 45 : -45,
    opacity: 0,
    scale: 0.95,
    transformOrigin: dir > 0 ? "left center" : "right center",
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
    transformOrigin: "center center",
  },
  exit: (dir: number) => ({
    rotateY: dir < 0 ? 45 : -45,
    opacity: 0,
    scale: 0.95,
    transformOrigin: dir < 0 ? "left center" : "right center",
  }),
};

export function HeroPanel({ currentMonth, direction }: HeroPanelProps) {
  const monthIndex = currentMonth.getMonth();
  const year = currentMonth.getFullYear();
  const image = useMemo(() => monthImages[monthIndex], [monthIndex]);

  return (
    <div
      className="relative w-full overflow-hidden lg:w-[46%] lg:min-h-[580px] aspect-[4/3] lg:aspect-auto"
      style={{ perspective: "1200px" }}
    >
      <AnimatePresence custom={direction} mode="popLayout">
        <motion.div
          key={`${monthIndex}-${year}`}
          custom={direction}
          variants={flipVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <img
            src={image.url}
            alt={image.alt}
            className="h-full w-full object-cover"
            loading="eager"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/5" />
        </motion.div>
      </AnimatePresence>

      {/* Month & year overlay */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-6 lg:p-8">
        <AnimatePresence custom={direction} mode="popLayout">
          <motion.div
            key={`text-${monthIndex}-${year}`}
            custom={direction}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.12 }}
          >
            <h1 className="heading-display text-4xl lg:text-5xl xl:text-6xl text-white drop-shadow-lg">
              {MONTH_NAMES[monthIndex]}
            </h1>
            <p className="mt-1 text-lg lg:text-xl text-white/80 font-sans font-light tracking-wider">
              {format(currentMonth, "yyyy")}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Photographer credit */}
      <div className="absolute right-3 top-3 z-10 rounded-lg bg-black/40 px-2.5 py-1 backdrop-blur-sm">
        <span className="text-[10px] text-white/70 font-sans">
          📷 {image.photographer}
        </span>
      </div>
    </div>
  );
}
