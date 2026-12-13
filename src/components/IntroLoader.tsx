
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function IntroLoader({ motionPaused }: { motionPaused: boolean }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, motionPaused ? 300 : 1250);
    return () => clearTimeout(timer);
  }, [motionPaused]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading Mohammed Maaz portfolio"
          initial={{ y: 0 }}
          exit={
            motionPaused
              ? { opacity: 0 }
              : { y: "-100%", transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#D2FF00] px-6 py-8 text-[#0A0A0C]"
        >
          <div aria-hidden="true" />

          {/* Centered Geometric MM Mark (Lando LN-inspired) */}
          <motion.div
            initial={motionPaused ? false : { scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <svg
              width="64"
              height="64"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M10 50V14L24 34L32 22L40 34L54 14V50"
                stroke="#0A0A0C"
                strokeWidth="6"
                strokeLinecap="square"
                strokeLinejoin="miter"
                initial={motionPaused ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>

          {/* Bottom Micro Label */}
          <motion.div
            initial={motionPaused ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="font-[family-name:var(--font-syne)] text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0A0A0C]"
          >
            LOAD MAAZ
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
