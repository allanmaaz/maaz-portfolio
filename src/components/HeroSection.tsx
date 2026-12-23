import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Hand } from "lucide-react";
import { TopographyBg } from "./TopographyBg";
import { MonogramLogo, SignatureSvg } from "./SignatureSvg";
import { FluidPortraitReveal } from "./FluidPortraitReveal";
import { navigateTo } from "@/lib/navigation";

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, rx: 0, ry: 0 });
  const [cartoonLocked, setCartoonLocked] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // Hero UI fades out as the full-bleed frame begins shrinking
  const heroUiOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  // Dynamic per-frame scale & mobile-only 1:1 square crop
  const frameScale = useTransform(scrollYProgress, (v) => {
    const mobile = typeof window !== "undefined" && window.innerWidth < 640;
    const target = mobile ? 0.68 : 0.42;
    const t = Math.min(1, Math.max(0, (v - 0.04) / 0.48));
    return 1 + (target - 1) * t;
  });

  const frameClip = useTransform(scrollYProgress, (v) => {
    if (typeof window === "undefined" || window.innerWidth >= 640) {
      return "inset(0% 0% 0% 0%)";
    }
    const t = Math.min(1, Math.max(0, (v - 0.04) / 0.48));
    const top = (t * 17).toFixed(2);
    const bottom = (t * 37).toFixed(2);
    return `inset(${top}% 0% ${bottom}% 0%)`;
  });

  // Gently scale the portrait down inside the box on scroll so hair & head never clip
  const innerPortraitScale = useTransform(scrollYProgress, (v) => {
    const mobile = typeof window !== "undefined" && window.innerWidth < 640;
    const target = mobile ? 0.78 : 0.9;
    const t = Math.min(1, Math.max(0, (v - 0.04) / 0.48));
    return 1 + (target - 1) * t;
  });

  const innerPortraitY = useTransform(scrollYProgress, [0.04, 0.52], ["0%", "-12%"]);

  // Subtle dark-maroon duotone tint over the shrunk beige frame so signature pops
  const frameTintOpacity = useTransform(scrollYProgress, [0.3, 0.55], [0, 0.45]);

  // Manifesto marquee & label reveal behind the shrinking frame
  const manifestoOpacity = useTransform(scrollYProgress, [0.14, 0.42], [0, 1]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current || cartoonLocked) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: nx * 10,
      y: ny * 8,
      rx: -ny * 4,
      ry: nx * 5,
    });
  };

  return (
    <section id="hero" ref={stageRef} className="relative w-full h-[240vh] bg-[#4A101D]">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0, rx: 0, ry: 0 })}
        className="sticky top-0 h-screen-safe w-full overflow-hidden flex items-center justify-center bg-[#4A101D]"
      >
        {/* Outer Maroon Topography & Marquee (revealed as the beige Hero frame shrinks) */}
        <TopographyBg variant="dark" />

        <motion.div
          style={{ opacity: manifestoOpacity }}
          className="pointer-events-none absolute top-20 sm:top-20 inset-x-0 z-10 flex flex-col items-center justify-center gap-1.5"
        >
          <MonogramLogo className="w-7 h-7 sm:hidden" color="#F5EFE6" />
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#E2C799]">
            MESSAGE FROM MAAZ
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: manifestoOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-[11%] sm:inset-0 z-10 flex flex-col justify-center overflow-hidden select-none"
        >
          <div className="animate-marquee-slow flex whitespace-nowrap">
            <span className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#E2C799] pr-8">
              SHIPPING AT SCALE &bull; DETERMINISTIC AI &bull; PRODUCTION FIRST &bull;{" "}
            </span>
            <span className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#E2C799] pr-8">
              SHIPPING AT SCALE &bull; DETERMINISTIC AI &bull; PRODUCTION FIRST &bull;{" "}
            </span>
          </div>
          <div className="animate-marquee-reverse flex whitespace-nowrap -mt-2 sm:-mt-3">
            <span className="font-display text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tight text-[#F5EFE6] pr-8">
              ENGINEERED FOR SPEED &bull; BUILT TO HOLD IN PROD &bull;{" "}
            </span>
            <span className="font-display text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tight text-[#F5EFE6] pr-8">
              ENGINEERED FOR SPEED &bull; BUILT TO HOLD IN PROD &bull;{" "}
            </span>
          </div>
        </motion.div>

        {/* THE SHRINKING BEIGE HERO FRAME */}
        <motion.div
          style={{ scale: frameScale, clipPath: frameClip }}
          className="relative z-20 w-full h-full bg-[#F5EFE6] overflow-hidden flex flex-col justify-end items-center shadow-2xl"
        >
          <TopographyBg variant="light" />

          {/* Mobile Centered Wordmark inside Frame */}
          <motion.div
            style={{ opacity: heroUiOpacity }}
            className="absolute top-20 inset-x-0 z-20 flex sm:hidden flex-col items-center text-center text-[#240A10] pointer-events-none"
          >
            <MonogramLogo className="w-7 h-7 mb-2" color="#240A10" />
            <div className="flex items-baseline gap-1.5 leading-none uppercase">
              <span className="font-serif text-2xl tracking-[0.04em]">Mohammed</span>
              <span className="font-display text-2xl font-bold tracking-[0.02em]">Maaz</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#6B1829] mt-1.5">
              SYSTEMS &amp; AI SINCE 2024
            </p>
          </motion.div>

          {/* Subtle Architectural Halo */}
          <motion.svg
            style={{ opacity: heroUiOpacity }}
            viewBox="0 0 500 500"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 w-[340px] h-[340px] sm:w-[540px] sm:h-[540px] opacity-40"
          >
            <circle cx="250" cy="240" r="210" stroke="rgba(107, 24, 41, 0.14)" strokeWidth="1" />
            <circle cx="250" cy="240" r="175" stroke="rgba(107, 24, 41, 0.1)" strokeWidth="1" />
          </motion.svg>

          {/* Portrait Inside the Shrinking Frame */}
          <motion.div
            style={{ scale: innerPortraitScale, y: innerPortraitY, transformOrigin: "50% 50%" }}
            className="relative z-10 w-full flex items-end justify-center [perspective:1200px]"
          >
            <motion.div
              animate={
                cartoonLocked
                  ? { x: 0, y: 0, rotateX: 0, rotateY: 0, scale: 1.02 }
                  : { x: tilt.x, y: tilt.y, rotateX: tilt.rx, rotateY: tilt.ry, scale: 1 }
              }
              transition={{ type: "spring", stiffness: 130, damping: 18 }}
              className="relative shrink-0 w-[80vh] h-[80vh] sm:w-[94vh] sm:h-[94vh] max-w-none flex items-end justify-center animate-portrait-breathe"
            >
              <FluidPortraitReveal
                baseSrc="/portrait-cutout.webp"
                revealSrc="/portrait-cartoon.webp"
                alt="Mohammed Maaz"
                locked={cartoonLocked}
              />
            </motion.div>
          </motion.div>

          {/* Warm Maroon Duotone Overlay as Frame Settles */}
          <motion.div
            style={{ opacity: frameTintOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-[#240A10]"
          />

          {/* Desktop Bottom-Left Flagship Widget */}
          <motion.a
            style={{ opacity: heroUiOpacity }}
            href="/hall-of-fame"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/hall-of-fame");
            }}
            className="hidden sm:block sm:absolute sm:left-8 sm:bottom-8 z-30 group bg-[#EBE1D3]/90 backdrop-blur-sm border border-[#6B1829]/20 p-3.5 w-48 notched-card-sm hover:border-[#6B1829] transition-colors text-[#240A10]"
          >
            <div className="text-center space-y-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6B1829]">
                FLAGSHIP BUILD
              </p>
              <svg viewBox="0 0 120 44" fill="none" className="w-24 h-9 mx-auto" aria-hidden="true">
                <path
                  d="M12 32 L34 12 L68 12 L84 26 L108 16 L100 34 L48 34 Z"
                  stroke="#240A10"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle cx="34" cy="12" r="2.8" fill="#6B1829" />
                <circle cx="84" cy="26" r="2.8" fill="#6B1829" />
              </svg>
              <p className="font-display text-xs font-bold uppercase tracking-wider text-[#240A10]">
                AIGENTRA // 308 TESTS
              </p>
              <div className="border-t border-[#6B1829]/15 pt-2 flex flex-col items-center gap-1">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#240A10]/70">
                  FULL-STACK &amp; AI
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#6B1829]/75">
                  SINCE 2024
                </span>
              </div>
            </div>
          </motion.a>

          {/* Desktop Bottom-Right Scroll Cue */}
          <motion.a
            style={{ opacity: heroUiOpacity }}
            href="/manifesto"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/manifesto");
            }}
            className="hidden sm:inline-flex sm:absolute sm:right-8 sm:bottom-8 z-30 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#240A10] hover:text-[#6B1829] transition-colors"
          >
            <span>Scroll</span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#6B1829]/30 bg-[#EBE1D3]">
              <ArrowDown className="w-3.5 h-3.5 text-[#6B1829]" />
            </span>
          </motion.a>

          {/* Mobile Bottom-Right "TAP TO LOCK" */}
          <motion.div
            style={{ opacity: heroUiOpacity }}
            className="sm:hidden absolute right-5 bottom-5 z-30"
          >
            <button
              type="button"
              onClick={() => setCartoonLocked((prev) => !prev)}
              className="inline-flex items-center gap-2.5 cursor-pointer group"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5EFE6] drop-shadow-sm">
                {cartoonLocked ? "UNLOCKED" : "TAP TO LOCK"}
              </span>
              <span
                className={`inline-flex items-center justify-center w-10 h-10 rounded-lg transition-colors shadow-md ${
                  cartoonLocked
                    ? "bg-[#E2C799] text-[#240A10]"
                    : "bg-[#6B1829] text-[#F5EFE6]"
                }`}
              >
                <Hand className="w-4 h-4" />
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Per-Scroll Animated Signature Drawing Across the Shrunk Box */}
        <div className="pointer-events-none absolute inset-0 -translate-y-8 sm:translate-y-0 z-30 flex items-center justify-center">
          <SignatureSvg
            className="w-64 sm:w-80 h-56 drop-shadow-[0_0_22px_rgba(226,199,153,0.5)]"
            color="#E2C799"
            strokeWidth={11}
            scrollProgress={scrollYProgress}
            scrollRange={[0.48, 0.92]}
          />
        </div>
      </div>
    </section>
  );
}
