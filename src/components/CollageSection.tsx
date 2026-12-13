import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TopographyBg } from "./TopographyBg";

interface CollageCard {
  id: string;
  label: string;
  img: string;
  href: string;
  size: "sm" | "md" | "lg";
  align: string;
  monochrome?: boolean;
}

const COLLAGE_CARDS: CollageCard[] = [
  {
    id: "sansend",
    label: "SANSEND, 2026",
    img: "/projects/sansend.jpg",
    href: "https://sansend.vercel.app",
    size: "md",
    align: "self-start mt-16",
  },
  {
    id: "hash",
    label: "CONSENSUS, 2026",
    img: "/projects/hash.jpg",
    href: "https://hash.allanmaazimdad.workers.dev",
    size: "sm",
    align: "self-end mb-14",
    monochrome: true,
  },
  {
    id: "sayn",
    label: "SAYN, 2026",
    img: "/projects/sayn.jpg",
    href: "https://sayn.pages.dev",
    size: "lg",
    align: "self-center mt-8",
  },
  {
    id: "turfout",
    label: "TURFOUT, 2026",
    img: "/projects/turfout.jpg",
    href: "https://turfout.pages.dev",
    size: "sm",
    align: "self-start mt-12",
    monochrome: true,
  },
  {
    id: "blud",
    label: "BLUD, 2025",
    img: "/projects/blud.jpg",
    href: "https://blud-sage.vercel.app",
    size: "md",
    align: "self-end mb-10",
  },
  {
    id: "bankitis",
    label: "BANKITIS, 2026",
    img: "/projects/bankitis.jpg",
    href: "https://bankitis.pages.dev",
    size: "sm",
    align: "self-start mt-20",
    monochrome: true,
  },
  {
    id: "sankys",
    label: "SANKY'S, 2025",
    img: "/projects/sankys.jpg",
    href: "https://sankys.vercel.app",
    size: "lg",
    align: "self-center",
  },
  {
    id: "reviewguard",
    label: "REVIEWGUARD, 2026",
    img: "/projects/reviewguard.jpg",
    href: "https://thetruemava.pages.dev/",
    size: "sm",
    align: "self-end mb-16",
    monochrome: true,
  },
  {
    id: "grubmonkeys",
    label: "GRUB MONKEYS 3D, 2025",
    img: "/projects/grubmonkeys.jpg",
    href: "https://grubmonkeys.netlify.app/",
    size: "md",
    align: "self-start mt-14",
  },
];

const SIZE_CLASSES: Record<CollageCard["size"], string> = {
  sm: "w-56 lg:w-64 aspect-[4/3]",
  md: "w-72 lg:w-80 aspect-[4/3]",
  lg: "w-[380px] lg:w-[480px] aspect-[4/3]",
};

export function CollageSection() {
  const desktopStageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: desktopStageRef,
    offset: ["start start", "end end"],
  });

  // Smooth horizontal glide from right side across the viewport
  const trackX = useTransform(scrollYProgress, [0, 1], ["12%", "-64%"]);

  // Smooth Maroon (#4A101D) -> Dusty Rose (#8A5459) -> Warm Beige (#F5EFE6) background shift
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.45, 0.78, 1],
    ["#4A101D", "#783E46", "#D9C7BA", "#F5EFE6"],
  );

  const quoteColor = useTransform(scrollYProgress, [0.45, 0.78], ["#F5EFE6", "#240A10"]);

  return (
    <section id="collage" className="relative w-full">
      {/* Desktop Sticky Horizontal-Gliding Collage (Screenshots 2 & 3) */}
      <div ref={desktopStageRef} className="hidden md:block relative h-[300vh]">
        <motion.div
          style={{ backgroundColor: bgColor }}
          className="sticky top-0 h-screen w-full overflow-hidden flex items-center"
        >
          <TopographyBg variant="dark" className="opacity-45" />

          {/* Floating Editorial Quote Top-Center */}
          <motion.div
            style={{ color: quoteColor }}
            className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 z-10 max-w-md text-left px-6"
          >
            <p className="font-serif text-2xl lg:text-3xl leading-snug">
              It doesn&apos;t matter <strong className="font-semibold">where</strong> you start,
              it&apos;s <strong className="font-semibold">how</strong> you progress from there.
            </p>
          </motion.div>

          {/* Horizontal Gliding Track */}
          <motion.div
            style={{ x: trackX }}
            className="relative z-20 flex items-center gap-20 lg:gap-28 px-12 h-[72vh] w-max"
          >
            {COLLAGE_CARDS.slice(0, 5).map((card) => (
              <a
                key={card.id}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group shrink-0 ${card.align}`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E2C799] mb-2 drop-shadow-sm">
                  {card.label}
                </p>
                <div
                  className={`${SIZE_CLASSES[card.size]} overflow-hidden bg-[#1A0A0E] border border-[#F5EFE6]/20 group-hover:border-[#E2C799] shadow-2xl transition-all duration-300 group-hover:-translate-y-2`}
                >
                  <img
                    src={card.img}
                    alt={card.label}
                    className={`w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105 ${
                      card.monochrome ? "grayscale contrast-110 group-hover:grayscale-0" : ""
                    }`}
                  />
                </div>
              </a>
            ))}

            {/* Mid-Track Serif Quote */}
            <div className="shrink-0 w-80 self-end mb-20 px-4">
              <p className="font-serif text-2xl text-[#240A10] leading-snug">
                Since writing my first concurrent Java threads, I&apos;ve worked{" "}
                <strong className="font-semibold text-[#6B1829]">tirelessly</strong> to ship
                systems that hold up in production.
              </p>
            </div>

            {COLLAGE_CARDS.slice(5).map((card) => (
              <a
                key={card.id}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group shrink-0 ${card.align}`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#240A10]/75 mb-2">
                  {card.label}
                </p>
                <div
                  className={`${SIZE_CLASSES[card.size]} overflow-hidden bg-[#1A0A0E] border border-[#240A10]/20 group-hover:border-[#6B1829] shadow-2xl transition-all duration-300 group-hover:-translate-y-2`}
                >
                  <img
                    src={card.img}
                    alt={card.label}
                    className={`w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105 ${
                      card.monochrome ? "grayscale contrast-110 group-hover:grayscale-0" : ""
                    }`}
                  />
                </div>
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile Staggered Slide-In from Right */}
      <div
        className="md:hidden relative w-full overflow-hidden py-20 px-5 space-y-12"
        style={{
          background:
            "linear-gradient(180deg, #4A101D 0%, #783E46 40%, #D9C7BA 75%, #F5EFE6 100%)",
        }}
      >
        <TopographyBg variant="dark" className="opacity-45" />

        <div className="relative z-10 text-[#F5EFE6] px-1">
          <p className="font-serif text-2xl leading-snug">
            It doesn&apos;t matter <strong className="font-semibold text-[#E2C799]">where</strong> you start,
            it&apos;s <strong className="font-semibold text-[#E2C799]">how</strong> you progress from there.
          </p>
        </div>

        <div className="relative z-10 space-y-10">
          {COLLAGE_CARDS.map((card, idx) => (
            <motion.a
              key={card.id}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`block ${idx % 2 === 0 ? "pr-6" : "pl-6"}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E2C799] mb-1.5">
                {card.label}
              </p>
              <div className="aspect-[16/10] overflow-hidden bg-[#1A0A0E] border border-[#F5EFE6]/20 shadow-xl">
                <img
                  src={card.img}
                  alt={card.label}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
