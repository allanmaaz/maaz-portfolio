
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";

export function ChapterHero({ motionPaused }: { motionPaused: boolean }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (motionPaused) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
    setTilt({ x, y });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden border-b border-white/10 px-4 pb-10 pt-10 sm:px-6 sm:pt-14"
    >
      {/* Ambient Volt Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D2FF00]/15 blur-[130px] sm:h-[460px] sm:w-[460px]"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center text-center">
        <motion.div
          initial={motionPaused ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-zinc-300"
        >
          <span className={`h-2 w-2 rounded-full bg-[#D2FF00] ${motionPaused ? "" : "animate-pulse"}`} />
          Open for Software Engineering Roles
        </motion.div>

        {/* Big Lando-style kinetic display */}
        <motion.h1
          initial={motionPaused ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="font-[family-name:var(--font-syne)] text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-white sm:text-7xl lg:text-8xl"
        >
          MOHAMMED <span className="text-[#D2FF00]">MAAZ</span>
        </motion.h1>

        <p className="mt-4 max-w-md text-sm text-zinc-400 sm:text-base">
          Software Engineer crafting fast backends, AI apps, and products people love using.
        </p>

        {/* Interactive 3D-Tilt LEGO / Avatar Centerpiece */}
        <div
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="mt-8 w-full max-w-[260px] sm:max-w-[300px]"
          style={{ perspective: "900px" }}
        >
          <motion.div
            animate={
              motionPaused
                ? { rotateX: 0, rotateY: 0 }
                : { rotateX: tilt.y, rotateY: tilt.x }
            }
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
            className="relative flex aspect-square flex-col items-center justify-center rounded-3xl border border-[#D2FF00]/40 bg-gradient-to-b from-[#1A1A20] to-[#0E0E11] p-6 shadow-[0_25px_70px_-15px_rgba(210,255,0,0.18)]"
          >
            {/* Stylized LEGO-inspired Mini Figure SVG */}
            <svg
              viewBox="0 0 120 140"
              className="h-36 w-36 drop-shadow-[0_12px_20px_rgba(0,0,0,0.6)] sm:h-44 sm:w-44"
              aria-label="Stylized 3D character placeholder"
            >
              {/* Stud */}
              <rect x="48" y="8" width="24" height="10" rx="3" fill="#D2FF00" />
              {/* Head */}
              <rect x="34" y="18" width="52" height="44" rx="12" fill="#FBBF24" />
              {/* Visor / Sunglasses */}
              <rect x="38" y="30" width="44" height="14" rx="5" fill="#0A0A0C" />
              <rect x="42" y="33" width="14" height="4" rx="2" fill="#D2FF00" opacity="0.85" />
              {/* Smile */}
              <path d="M50 51 Q60 57 70 51" stroke="#0A0A0C" strokeWidth="3" strokeLinecap="round" fill="none" />
              {/* Racing Jacket Torso */}
              <path d="M28 66 L92 66 L98 114 L22 114 Z" rx="8" fill="#18181B" stroke="#D2FF00" strokeWidth="2.5" />
              <path d="M54 66 L66 66 L66 114 L54 114 Z" fill="#D2FF00" />
              {/* Arms */}
              <rect x="12" y="70" width="14" height="36" rx="7" fill="#27272A" />
              <rect x="94" y="70" width="14" height="36" rx="7" fill="#27272A" />
              {/* Legs */}
              <rect x="34" y="114" width="22" height="20" rx="4" fill="#09090B" />
              <rect x="64" y="114" width="22" height="20" rx="4" fill="#09090B" />
            </svg>
            <span className="mt-2 rounded-full bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-400">
              Move cursor / tap to tilt
            </span>
          </motion.div>
        </div>

        {/* Clean CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-[#D2FF00] px-6 py-3 text-xs font-bold tracking-wide text-[#0A0A0C] transition-transform hover:scale-[1.03]"
          >
            See My Work
            <ArrowDown className="h-4 w-4" />
          </a>

          <a
            href="/Mohammed_Maaz_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition-colors hover:border-[#D2FF00] hover:text-[#D2FF00]"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
