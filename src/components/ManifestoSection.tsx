import { motion } from "framer-motion";
import { TopographyBg } from "./TopographyBg";

const MANIFESTO_LINES = [
  <span key="1">
    <span className="font-serif font-normal text-[#E2C799]">REDEFINING</span> SYSTEMS,
  </span>,
  <span key="2">
    SHIPPING FOR <span className="font-serif font-normal text-[#E2C799]">SCALE</span>,
  </span>,
  <span key="3">BRINGING IT ALL INTO</span>,
  <span key="4">PRODUCTION. DEFINING A</span>,
  <span key="5">
    <span className="font-serif font-normal text-[#E2C799]">LEGACY</span> IN SOFTWARE
  </span>,
  <span key="6">ON AND OFF THE</span>,
  <span key="7">CLOUD.</span>,
];

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative w-full bg-[#4A101D] text-[#F5EFE6] overflow-hidden pt-16 pb-28 sm:pt-24 sm:pb-36"
    >
      <TopographyBg variant="dark" />

      {/* Giant Mixed-Typography Manifesto Statement */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-1.5 mb-8"
        >
          <div className="inline-flex items-center gap-2 text-[#E2C799] font-mono text-[10px] uppercase tracking-[0.24em]">
            <span>&#10022;</span>
            <span>FULL-STACK &amp; AI SYSTEMS</span>
            <span>&#10022;</span>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5EFE6]/50">
            SINCE 2024
          </span>
        </motion.div>

        <h2 className="font-display text-4xl sm:text-6xl md:text-[5.2rem] font-bold uppercase leading-[0.98] tracking-tight text-[#F5EFE6]">
          {MANIFESTO_LINES.map((line, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block"
            >
              {line}
            </motion.span>
          ))}
        </h2>
      </div>
    </section>
  );
}
