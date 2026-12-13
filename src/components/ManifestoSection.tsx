import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TopographyBg } from "./TopographyBg";

const INTRO_LINES = [
  <span key="1">
    <span className="font-serif font-normal text-[#E2C799]">REDEFINING</span> SYSTEMS,
  </span>,
  <span key="2">
    SHIPPING FOR <span className="font-serif font-normal text-[#E2C799]">SCALE</span>,
  </span>,
  <span key="3">BRINGING IT ALL INTO</span>,
  <span key="4">PRODUCTION. DEFINING A</span>,
];

type WriteupSegment = {
  text: string;
  className?: string;
};

const WRITEUP_LINES: WriteupSegment[][] = [
  [
    { text: "LEGACY", className: "font-serif font-normal text-[#E2C799]" },
    { text: " IN SOFTWARE" },
  ],
  [{ text: "ON AND OFF THE" }],
  [{ text: "CLOUD." }],
];

const CHAR_STEP = 0.032;
const WRITEUP_BASE_DELAY = 0.32;

export function ManifestoSection() {
  const writeupRef = useRef<HTMLSpanElement | null>(null);
  const writeupInView = useInView(writeupRef, { once: true, amount: 0.35 });

  let runningCharIndex = 0;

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
          {INTRO_LINES.map((line, idx) => (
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

          {/* Last three lines: sequential character-by-character write-up */}
          <span ref={writeupRef} className="block">
            {WRITEUP_LINES.map((segments, lineIdx) => (
              <span key={lineIdx} className="block">
                {segments.map((segment, segIdx) => {
                  const tokens = segment.text.split(/(\s+)/);
                  return tokens.map((token, tokenIdx) => {
                    if (/^\s+$/.test(token)) {
                      runningCharIndex += 1;
                      return " ";
                    }
                    return (
                      <span
                        key={`${lineIdx}-${segIdx}-${tokenIdx}`}
                        className={`inline-block whitespace-nowrap ${segment.className ?? ""}`}
                      >
                        {token.split("").map((char, charIdx) => {
                          const delay = WRITEUP_BASE_DELAY + runningCharIndex * CHAR_STEP;
                          runningCharIndex += 1;

                          return (
                            <motion.span
                              key={charIdx}
                              initial={{ opacity: 0, y: 8 }}
                              animate={
                                writeupInView
                                  ? { opacity: 1, y: 0 }
                                  : { opacity: 0, y: 8 }
                              }
                              transition={{
                                duration: 0.06,
                                delay,
                                ease: "easeOut",
                              }}
                              className="inline-block"
                            >
                              {char}
                            </motion.span>
                          );
                        })}
                      </span>
                    );
                  });
                })}
              </span>
            ))}
          </span>
        </h2>
      </div>
    </section>
  );
}
