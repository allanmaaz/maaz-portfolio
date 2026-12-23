import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CornerDownRight } from "lucide-react";
import { TopographyBg } from "./TopographyBg";
import { navigateTo } from "@/lib/navigation";

export function TrackSplitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  // Zip/glide opposing portraits in from left and right on scroll
  const leftPortraitX = useTransform(scrollYProgress, [0, 1], [-180, 0]);
  const rightPortraitX = useTransform(scrollYProgress, [0, 1], [180, 0]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  const handleSelect = () => {
    navigateTo("/hall-of-fame");
  };

  return (
    <section
      id="disciplines"
      ref={sectionRef}
      className="relative w-full bg-[#F5EFE6] text-[#240A10] py-28 sm:py-40 overflow-hidden"
    >
      <TopographyBg variant="light" />

      {/* Left Edge Cutout Portrait sliding in from Left */}
      <motion.div
        aria-hidden="true"
        style={{ x: leftPortraitX, opacity: portraitOpacity }}
        className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/4 w-72 h-72 pointer-events-none select-none"
      >
        <img
          src="/portrait-cutout.webp"
          alt=""
          width={900}
          height={900}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain drop-shadow-[0_18px_28px_rgba(74,16,29,0.22)]"
        />
      </motion.div>

      {/* Right Edge Cartoon Cutout Portrait sliding in from Right */}
      <motion.div
        aria-hidden="true"
        style={{ x: rightPortraitX, opacity: portraitOpacity }}
        className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-72 h-72 pointer-events-none select-none"
      >
        <img
          src="/portrait-cartoon.webp"
          alt=""
          width={900}
          height={900}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain scale-x-[-1] drop-shadow-[0_18px_28px_rgba(74,16,29,0.22)]"
        />
      </motion.div>

      {/* Center Dual Columns */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12 text-center">
        {/* Column 1: AI & Systems */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <div className="relative inline-block">
            <h2 className="leading-[0.88] uppercase">
              <span className="block font-serif text-5xl sm:text-6xl font-normal text-[#240A10]">
                AI &amp;
              </span>
              <span className="block font-display text-5xl sm:text-6xl font-bold text-[#240A10]">
                SYSTEMS
              </span>
            </h2>
            <svg
              viewBox="0 0 180 90"
              fill="none"
              aria-hidden="true"
              className="w-36 h-20 absolute -bottom-3 left-1/2 -translate-x-1/2 pointer-events-none opacity-85"
            >
              <motion.path
                d="M20 68 C45 25, 78 18, 92 48 C105 72, 128 22, 160 15"
                stroke="#6B1829"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>

          <p className="mt-6 text-sm text-[#240A10]/75 max-w-[260px] leading-relaxed">
            Deterministic agent authority, 50GB+ distributed transfers, and edge AI gateways.
          </p>

          <button
            type="button"
            onClick={handleSelect}
            aria-label="Explore AI and Systems projects"
            className="mt-6 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#6B1829] hover:bg-[#53111F] text-[#F5EFE6] transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <CornerDownRight className="w-4 h-4 text-[#E2C799]" />
          </button>
        </motion.div>

        {/* Column 2: Web & Client */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <h2 className="leading-[0.88] uppercase">
            <span className="block font-serif text-5xl sm:text-6xl font-normal text-[#240A10]">
              WEB &amp;
            </span>
            <span className="block font-display text-5xl sm:text-6xl font-bold text-[#240A10]">
              CLIENT
            </span>
          </h2>

          <p className="mt-6 text-sm text-[#240A10]/75 max-w-[260px] leading-relaxed">
            Production React builds, real-time WebSockets, and live client launches.
          </p>

          <button
            type="button"
            onClick={handleSelect}
            aria-label="Explore Web and Client projects"
            className="mt-6 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#6B1829] hover:bg-[#53111F] text-[#F5EFE6] transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <CornerDownRight className="w-4 h-4 text-[#E2C799]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
