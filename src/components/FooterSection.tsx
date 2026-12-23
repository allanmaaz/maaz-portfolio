import { useRef } from "react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { navigateTo } from "@/lib/navigation";

interface FooterSectionProps {
  onOpenResume: () => void;
}

interface FanCardData {
  name: string;
  tag: string;
  img: string;
  rot: number;
  targetY: number;
  offsetFromCenter: number;
  z: string;
}

const FAN_CARDS: FanCardData[] = [
  { name: "AIGENTRA", tag: "308 TESTS", img: "/cards/aigentra.jpg", rot: -14, targetY: 40, offsetFromCenter: -3, z: "z-0" },
  { name: "SANSEND", tag: "50GB+ S3", img: "/cards/sansend.jpg", rot: -9, targetY: 20, offsetFromCenter: -2, z: "z-10" },
  { name: "SAYN", tag: "ANDROID IME", img: "/cards/sayn.jpg", rot: -4, targetY: 8, offsetFromCenter: -1, z: "z-20" },
  { name: "MAAZ", tag: "PORTRAIT", img: "/portrait.jpg", rot: 0, targetY: -8, offsetFromCenter: 0, z: "z-30" },
  { name: "SENTINEL", tag: "5-AGENT AI", img: "/cards/sentinel.jpg", rot: 4, targetY: 8, offsetFromCenter: 1, z: "z-20" },
  { name: "ZWAPY", tag: "GEMINI AI", img: "/cards/zwapy.jpg", rot: 9, targetY: 20, offsetFromCenter: 2, z: "z-10" },
  { name: "GRUB 3D", tag: "THREE.JS", img: "/cards/grub3d.jpg", rot: 14, targetY: 40, offsetFromCenter: 3, z: "z-0" },
];

function AnimatedFanCard({
  card,
  scrollProgress,
}: {
  card: FanCardData;
  scrollProgress: MotionValue<number>;
}) {
  // Start stacked as a single deck behind center card, then fan out on scroll
  const x = useTransform(scrollProgress, (v) => {
    const mobile = typeof window !== "undefined" && window.innerWidth < 640;
    const step = mobile ? 72 : 148;
    const startX = -card.offsetFromCenter * step;
    const t = Math.min(1, Math.max(0, v));
    return startX * (1 - t);
  });

  const rotate = useTransform(scrollProgress, [0, 1], [0, card.rot]);
  const y = useTransform(scrollProgress, [0, 1], [0, card.targetY]);

  return (
    <motion.a
      href="/hall-of-fame"
      onClick={(e) => {
        e.preventDefault();
        navigateTo("/hall-of-fame");
      }}
      style={{ x, y, rotate }}
      whileHover={{ y: card.targetY - 24, zIndex: 40 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`group relative w-28 sm:w-44 md:w-52 h-44 sm:h-72 md:h-80 rounded-2xl shadow-2xl overflow-hidden p-3.5 sm:p-5 flex flex-col justify-between bg-[#1A0A0E] text-[#F5EFE6] border border-[#E2C799]/20 cursor-pointer ${card.z}`}
    >
      <img
        src={card.img}
        alt={card.name}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0E]/90 via-[#1A0A0E]/15 to-[#1A0A0E]/40" />
      <span className="relative z-10 font-mono text-[8px] sm:text-[10px] uppercase tracking-widest text-[#E2C799]">
        {card.tag}
      </span>
      <span className="relative z-10 font-display text-sm sm:text-2xl font-bold uppercase tracking-tight text-[#F5EFE6]">
        {card.name}
      </span>
    </motion.a>
  );
}

export function FooterSection({ onOpenResume }: FooterSectionProps) {
  const arcRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.4 });
  const { scrollYProgress } = useScroll({
    target: arcRef,
    offset: ["start end", "center center"],
  });

  return (
    <footer
      id="connect"
      className="relative w-full bg-[#F5EFE6] text-[#240A10] pt-20 overflow-hidden"
    >
      {/* Section Heading: Kinetic blur-to-focus + calligraphic ink-sweep */}
      <div ref={headingRef} className="text-center px-4 mb-10">
        <h2 className="leading-[0.9] uppercase">
          <motion.span
            initial={{ letterSpacing: "0.24em" }}
            animate={
              headingInView ? { letterSpacing: "0em" } : { letterSpacing: "0.24em" }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="block font-display text-3xl sm:text-5xl font-bold text-[#240A10]"
          >
            {"WHAT'S UP".split("").map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={
                  headingInView
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: 14, filter: "blur(6px)" }
                }
                transition={{
                  duration: 0.42,
                  delay: 0.05 + idx * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.span>
          <motion.span
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0, y: 12 }}
            animate={
              headingInView
                ? { clipPath: "inset(0 0% 0 0)", opacity: 1, y: 0 }
                : { clipPath: "inset(0 100% 0 0)", opacity: 0, y: 12 }
            }
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="block font-serif text-3xl sm:text-5xl font-normal text-[#6B1829]"
          >
            ON SOCIALS
          </motion.span>
        </h2>
      </div>

      {/* Scroll-Triggered Fanning Card Deck */}
      <div ref={arcRef} className="max-w-6xl mx-auto px-4 pt-4 pb-16">
        <div className="flex items-center justify-center -space-x-10 sm:-space-x-8 overflow-visible py-8">
          {FAN_CARDS.map((card) => (
            <AnimatedFanCard
              key={card.name}
              card={card}
              scrollProgress={scrollYProgress}
            />
          ))}
        </div>

        <div className="text-center mt-12 space-y-5">
          <h3 className="font-serif text-2xl sm:text-3xl text-[#240A10]">
            Connect with Maaz on socials
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
            <a
              href="https://github.com/allanmaaz"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6B1829] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/allanmaaz/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6B1829] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:allanmaazimdad@gmail.com"
              className="hover:text-[#6B1829] transition-colors"
            >
              Email
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-[#6B1829] transition-colors uppercase cursor-pointer"
            >
              Resume
            </button>
          </div>
        </div>
      </div>

      {/* Rising Maroon Glow + Curved Espresso-Maroon Footer Tab */}
      <div className="relative pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#6B1829]/55 via-[#6B1829]/15 to-transparent"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5">
          <div className="bg-[#1A0A0E] text-[#F5EFE6] rounded-t-3xl px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-x border-[#E2C799]/15">
            <div className="flex flex-col leading-[0.88] text-center sm:text-left">
              <span className="font-serif text-base uppercase">Mohammed</span>
              <span className="font-display text-base font-bold uppercase text-[#E2C799]">
                Maaz
              </span>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-widest text-[#F5EFE6]/55">
              &copy; 2024&ndash;2026 ALLANMAAZ &bull; SINCE 2024
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
