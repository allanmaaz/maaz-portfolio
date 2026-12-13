import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MonogramLogo } from "./SignatureSvg";

const PRELOAD_ASSETS = [
  "/portrait-cutout.png",
  "/portrait-cartoon.png",
  "/portrait.png",
];

const MIN_DISPLAY_MS = 1250;

export function IntroLoader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let loadedCount = 0;
    let assetsReady = false;
    let minTimeReady = false;
    let cancelled = false;

    const tryFinish = () => {
      if (cancelled || !assetsReady || !minTimeReady) return;
      setProgress(100);
      setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, 280);
    };

    const tickAsset = () => {
      loadedCount += 1;
      if (cancelled) return;
      if (loadedCount >= PRELOAD_ASSETS.length) {
        assetsReady = true;
        tryFinish();
      }
    };

    PRELOAD_ASSETS.forEach((src) => {
      const img = new Image();
      img.onload = tickAsset;
      img.onerror = tickAsset;
      img.src = src;
    });

    // Smoothly advance percentage over ~1.25s
    const timer = setInterval(() => {
      setProgress((prev) => (prev < 96 ? Math.min(96, prev + 2) : prev));
    }, 26);

    const minTimer = setTimeout(() => {
      minTimeReady = true;
      tryFinish();
    }, MIN_DISPLAY_MS);

    const safetyTimeout = setTimeout(() => {
      assetsReady = true;
      minTimeReady = true;
      tryFinish();
    }, 2200);

    return () => {
      cancelled = true;
      clearInterval(timer);
      clearTimeout(minTimer);
      clearTimeout(safetyTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#1A0A0E] text-[#F5EFE6] flex flex-col items-center justify-between p-8 select-none"
        >
          <div className="w-full max-w-[1440px] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-[#E2C799]/75">
            <span>ALLANMAAZ // PORTFOLIO</span>
            <span>EST. 2024</span>
          </div>

          <div className="flex flex-col items-center gap-6">
            <motion.div
              animate={{ scale: [0.96, 1.04, 0.96] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <MonogramLogo className="w-12 h-12" color="#F5EFE6" />
            </motion.div>

            <div className="text-center space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.14em] text-[#F5EFE6]">
                MOHAMMED <span className="font-serif font-normal italic text-[#E2C799]">Maaz</span>
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5EFE6]/55">
                LOADING EXPERIENCE &bull; {progress}%
              </p>
            </div>

            <div className="w-52 sm:w-64 h-[2px] bg-[#F5EFE6]/15 overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-[#6B1829] to-[#E2C799]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.12 }}
              />
            </div>
          </div>

          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5EFE6]/45">
            SYSTEMS &bull; AI &bull; FULL-STACK
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
