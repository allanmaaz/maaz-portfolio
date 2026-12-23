import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { TopographyBg } from "./TopographyBg";

const EDITORIAL_QUOTE_WORDS = [
  "Since", "writing", "my", "first", "concurrent", "Java", "threads,",
  "I've", "worked", "tirelessly", "to", "ship", "systems", "that",
  "hold", "up", "in", "production.",
];

const AIGENTRA_SUBTEXT_WORDS =
  "Zero LLM payment tools. Ed25519 JWS cryptographic receipts & RFC 8785 canonicalization.".split(
    " "
  );

export function CollageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const slowY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const fastY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const aigentraTextRef = useRef<HTMLDivElement>(null);
  const aigentraInView = useInView(aigentraTextRef, { once: true, amount: 0.4 });

  const quoteRef = useRef<HTMLDivElement>(null);
  const quoteInView = useInView(quoteRef, { once: true, amount: 0.4 });

  return (
    <section
      id="collage"
      ref={sectionRef}
      className="relative w-full overflow-hidden py-24 sm:py-36 px-5 sm:px-10"
      style={{
        background:
          "linear-gradient(180deg, #4A101D 0%, #6D2937 32%, #B58E88 62%, #EAE0D2 82%, #F5EFE6 100%)",
      }}
    >
      <TopographyBg variant="dark" className="opacity-60" />

      <div className="relative z-10 max-w-[1320px] mx-auto space-y-20 sm:space-y-28">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <motion.div
            style={{ y: slowY }}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 md:col-start-2"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5EFE6]/75 mb-2">
              JAVA &amp; MULTITHREADING, 2024
            </p>
            <div className="group relative aspect-[4/3] bg-[#310A13] border border-[#E2C799]/25 p-6 flex flex-col justify-between shadow-xl overflow-hidden">
              <img
                src="/cards/threads.jpg"
                alt="Threads and DSA"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-65 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0E]/95 via-[#1A0A0E]/45 to-[#1A0A0E]/30" />
              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-[#E2C799]">
                <span>CHAPTER 01 // IGNITION</span>
                <span>CONCURRENCY</span>
              </div>
              <div className="relative z-10 space-y-1">
                <p className="font-display text-3xl uppercase text-[#F5EFE6]">
                  THREADS &amp; DSA
                </p>
                <p className="text-xs text-[#F5EFE6]/80 leading-relaxed">
                  Built rock-solid Java memory models, concurrent thread pools, and systematic LeetCode problem solving.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 md:col-start-9 space-y-3 text-[#F5EFE6]"
          >
            <p className="font-serif text-2xl sm:text-3xl leading-snug">
              It doesn&apos;t matter <strong className="font-semibold text-[#E2C799]">where</strong> you start,
              it&apos;s <strong className="font-semibold text-[#E2C799]">how</strong> you progress from there.
            </p>
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <motion.div
            style={{ y: fastY }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-3"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5EFE6]/80 mb-2">
              CLIENT PRODUCTION, 2025
            </p>
            <div className="group relative aspect-square bg-[#5A1826] border border-[#F5EFE6]/20 p-5 flex flex-col justify-between text-[#F5EFE6] overflow-hidden shadow-xl">
              <img
                src="/cards/web3d.jpg"
                alt="3D and Web Production"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0E]/95 via-[#1A0A0E]/45 to-[#1A0A0E]/30" />
              <span className="relative z-10 font-mono text-[10px] uppercase tracking-wider text-[#E2C799]">
                LIVE DEPLOYMENTS
              </span>
              <div className="relative z-10">
                <p className="font-display text-2xl uppercase">3D &amp; WEB</p>
                <p className="text-[11px] text-[#F5EFE6]/80 mt-1">
                  Shipped real-world restaurant &amp; campus portals on Vercel, Netlify &amp; Cloudflare.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ y: slowY }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5EFE6]/85 mb-2">
              AIGENTRA, 2026
            </p>
            <div className="group relative aspect-[16/11] bg-[#1A0A0E] border border-[#E2C799]/40 p-7 sm:p-10 flex flex-col justify-between shadow-2xl overflow-hidden">
              <img
                src="/cards/aigentra.jpg"
                alt="AIGENTRA Cryptographic Seal"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0E]/95 via-[#1A0A0E]/55 to-[#1A0A0E]/35" />
              <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#E2C799]">
                <span>01 // DETERMINISTIC AUTHORITY</span>
                <span className="px-2 py-0.5 bg-[#6B1829] text-[#F5EFE6] font-bold">
                  308 TESTS GREEN
                </span>
              </div>
              <div ref={aigentraTextRef} className="relative z-10">
                <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#F5EFE6] tracking-tight">
                  <motion.span
                    initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
                    animate={
                      aigentraInView
                        ? { clipPath: "inset(0 0% 0 0)", opacity: 1 }
                        : { clipPath: "inset(0 100% 0 0)", opacity: 0.4 }
                    }
                    transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    THE AI PROPOSES.
                  </motion.span>
                  <motion.span
                    initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
                    animate={
                      aigentraInView
                        ? { clipPath: "inset(0 0% 0 0)", opacity: 1 }
                        : { clipPath: "inset(0 100% 0 0)", opacity: 0.4 }
                    }
                    transition={{ duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-[#E2C799]"
                  >
                    AIGENTRA AUTHORIZES.
                  </motion.span>
                </h3>
                <p className="text-sm text-[#F5EFE6]/80 mt-3 max-w-md">
                  {AIGENTRA_SUBTEXT_WORDS.map((word, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, filter: "blur(4px)", y: 4 }}
                      animate={
                        aigentraInView
                          ? { opacity: 1, filter: "blur(0px)", y: 0 }
                          : { opacity: 0, filter: "blur(4px)", y: 4 }
                      }
                      transition={{
                        duration: 0.28,
                        delay: 0.62 + idx * 0.035,
                        ease: "easeOut",
                      }}
                      className="inline-block mr-[0.28em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ y: fastY }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-3"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#240A10]/75 md:text-[#F5EFE6]/80 mb-2">
              HACKATHONS, 2026
            </p>
            <div className="group relative aspect-square bg-[#5A1826] border border-[#F5EFE6]/20 p-5 flex flex-col justify-between text-[#F5EFE6] overflow-hidden shadow-xl">
              <img
                src="/cards/hackathons.jpg"
                alt="Hackathons"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0E]/95 via-[#1A0A0E]/45 to-[#1A0A0E]/30" />
              <span className="relative z-10 font-mono text-[10px] uppercase tracking-wider text-[#E2C799]">
                SIH &amp; FETCH-A-THON
              </span>
              <div className="relative z-10">
                <p className="font-display text-2xl uppercase">18+ SHIPPED</p>
                <p className="text-[11px] text-[#F5EFE6]/80 mt-1">
                  Multi-agent security swarms &amp; distributed systems built under pressure.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center pt-6">
          <div
            ref={quoteRef}
            className="md:col-span-5 md:col-start-2 space-y-3 text-[#240A10]"
          >
            <p className="font-serif text-2xl sm:text-3xl leading-snug">
              {EDITORIAL_QUOTE_WORDS.map((word, idx) => {
                const isHighlight = word === "tirelessly";
                const delay = 0.08 + idx * 0.038;

                return (
                  <span
                    key={idx}
                    className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-0.5"
                  >
                    <motion.span
                      initial={{ y: "115%", opacity: 0, rotate: 2 }}
                      animate={
                        quoteInView
                          ? { y: "0%", opacity: 1, rotate: 0 }
                          : { y: "115%", opacity: 0, rotate: 2 }
                      }
                      transition={{
                        duration: 0.52,
                        delay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block relative ${
                        isHighlight ? "font-semibold text-[#6B1829]" : ""
                      }`}
                    >
                      {word}
                      {isHighlight && (
                        <motion.span
                          initial={{ scaleX: 0 }}
                          animate={quoteInView ? { scaleX: 1 } : { scaleX: 0 }}
                          transition={{
                            duration: 0.45,
                            delay: delay + 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#6B1829]/70 origin-left"
                        />
                      )}
                    </motion.span>
                  </span>
                );
              })}
            </p>
          </div>

          <motion.div
            style={{ y: slowY }}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 md:col-start-8"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B1829] mb-2">
              SAYN &amp; SENTINELFLOW, 2026
            </p>
            <div className="group relative aspect-[4/3] bg-[#1A0A0E] border border-[#6B1829]/30 p-6 flex flex-col justify-between text-[#F5EFE6] shadow-xl overflow-hidden">
              <img
                src="/cards/sentinel.jpg"
                alt="Edge and Autonomy"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-65 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0E]/95 via-[#1A0A0E]/45 to-[#1A0A0E]/30" />
              <span className="relative z-10 font-mono text-[10px] uppercase tracking-wider text-[#E2C799]">
                ANDROID IME &amp; 5-AGENT SWARM
              </span>
              <div className="relative z-10">
                <p className="font-display text-2xl uppercase">EDGE &amp; AUTONOMY</p>
                <p className="text-xs text-[#F5EFE6]/80 mt-1">
                  Kotlin system overlay, Cloudflare Workers AI gateway, and Fetch.ai uAgents security swarm.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
