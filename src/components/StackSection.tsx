import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

const PARTNER_LOGOS = [
  "JAVA 21",
  "SPRING BOOT",
  "REACT 19",
  "TYPESCRIPT",
  "CLOUDFLARE",
  "AWS S3",
  "POSTGRESQL",
  "REDIS",
  "DOCKER",
  "SUPABASE",
  "GEMINI AI",
  "FETCH.AI",
];

export function StackSection() {
  return (
    <section
      id="stack"
      className="relative w-full bg-[#F5EFE6] text-[#240A10] py-28 sm:py-36 overflow-hidden"
    >
      {/* Giant Diagonal Maroon Brush Script Behind Content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <svg
          viewBox="0 0 900 380"
          fill="none"
          className="w-[95%] max-w-5xl h-auto opacity-15 -rotate-6"
        >
          <motion.path
            d="M40 310 C110 210, 190 95, 280 85 C235 190, 175 280, 225 295 C285 310, 355 155, 410 120 C385 200, 365 265, 420 268 C475 270, 520 155, 575 110 C550 185, 530 250, 585 255 C645 260, 705 130, 775 75 C730 165, 705 245, 765 250 C815 254, 845 190, 865 140"
            stroke="#6B1829"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.line
            x1="280"
            y1="285"
            x2="475"
            y2="230"
            stroke="#6B1829"
            strokeWidth="16"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <h2 className="leading-[0.88] uppercase">
              <span className="block font-display text-4xl sm:text-5xl font-bold text-[#240A10]">
                STACK
              </span>
              <span className="block font-serif text-4xl sm:text-5xl font-normal text-[#6B1829]">
                &amp; TOOLS
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 md:col-start-7"
          >
            <p className="text-sm sm:text-base text-[#240A10]/80 leading-relaxed max-w-md">
              Mohammed builds and deploys with modern cloud infrastructure, type-safe frameworks, and production-grade databases across web, edge, and mobile.
            </p>
          </motion.div>
        </div>

        <div className="relative overflow-hidden py-8 border-y border-[#6B1829]/15 bg-[#EBE1D3]/60 backdrop-blur-[2px]">
          <div className="animate-marquee-slow flex items-center gap-12 sm:gap-16 whitespace-nowrap">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, i) => (
              <span
                key={`${logo}-${i}`}
                className="font-display text-xl sm:text-2xl font-bold tracking-wider uppercase text-[#240A10]/85 hover:text-[#6B1829] transition-colors"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-[#EBE1D3]/80 backdrop-blur-sm border border-[#6B1829]/15 hover:border-[#6B1829]/55 hover:-translate-y-1.5 transition-all duration-300 p-5 space-y-3 shadow-sm hover:shadow-lg"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B1829]">
                {group.group}
              </p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.name} className="flex flex-col">
                    <span className="font-sans text-sm font-semibold text-[#240A10]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10px] text-[#240A10]/55">
                      {item.projects.join(", ")}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
