import { motion, useTransform, type MotionValue } from "framer-motion";

interface SignatureSvgProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
  animateOnView?: boolean;
  scrollProgress?: MotionValue<number>;
  scrollRange?: [number, number];
}

const SIGNATURE_STROKES = [
  // Intertwined double-M (upper W-stroke + lower M-stroke kissing at two crossings)
  "M 62 74 C 78 108, 96 146, 110 178 C 122 146, 132 114, 142 86 C 150 116, 158 148, 166 178 C 180 128, 194 80, 206 36",
  "M 88 294 C 96 254, 104 214, 110 178 C 122 212, 134 244, 146 274 C 154 240, 160 208, 166 178 C 182 218, 200 256, 216 294",
  // "ohd"
  "M 212 104 C 194 104, 186 124, 190 144 C 194 160, 212 162, 224 146 C 232 132, 228 106, 212 104",
  "M 256 34 C 254 78, 252 118, 250 156 C 260 128, 274 104, 284 110 C 292 116, 286 142, 290 154",
  "M 326 108 C 306 106, 296 128, 302 146 C 308 160, 324 154, 332 136 C 334 96, 330 58, 326 24 C 332 76, 336 124, 342 160",
  // "aaz"
  "M 244 196 C 224 190, 212 208, 216 226 C 220 240, 238 238, 246 220 C 248 212, 248 228, 254 234",
  "M 290 186 C 272 182, 262 200, 266 218 C 270 230, 286 228, 294 210 C 296 204, 296 218, 302 224",
  "M 304 176 C 322 170, 338 164, 350 162 C 334 184, 318 204, 306 224 C 324 220, 344 214, 362 210",
  // Signature diagonal underline slash
  "M 102 336 C 192 296, 292 250, 386 206",
];

function ScrollStroke({
  d,
  color,
  strokeWidth,
  scrollProgress,
  start,
  end,
}: {
  d: string;
  color: string;
  strokeWidth: number;
  scrollProgress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const pathLength = useTransform(scrollProgress, [start, end], [0, 1]);
  const opacity = useTransform(scrollProgress, [start, start + 0.015], [0, 1]);

  return (
    <motion.path
      d={d}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ pathLength, opacity }}
    />
  );
}

export function SignatureSvg({
  className = "w-48 h-24",
  color = "#D2FF00",
  strokeWidth = 10,
  animateOnView = true,
  scrollProgress,
  scrollRange = [0.48, 0.92],
}: SignatureSvgProps) {
  const total = SIGNATURE_STROKES.length;
  const [rangeStart, rangeEnd] = scrollRange;
  const span = rangeEnd - rangeStart;

  return (
    <svg
      viewBox="0 0 420 370"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Mohammed Maaz signature"
    >
      {SIGNATURE_STROKES.map((d, idx) => {
        if (scrollProgress) {
          const start = rangeStart + (idx / total) * span;
          const end = rangeStart + ((idx + 1) / total) * span;
          return (
            <ScrollStroke
              key={idx}
              d={d}
              color={color}
              strokeWidth={strokeWidth}
              scrollProgress={scrollProgress}
              start={start}
              end={end}
            />
          );
        }

        return (
          <motion.path
            key={idx}
            d={d}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={animateOnView ? { pathLength: 0, opacity: 0.15 } : { pathLength: 1, opacity: 1 }}
            whileInView={animateOnView ? { pathLength: 1, opacity: 1 } : undefined}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.42,
              delay: animateOnView ? idx * 0.08 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        );
      })}
    </svg>
  );
}

export function MonogramLogo({
  className = "w-7 h-7",
  color = "currentColor",
  accentColor = "#9E2A42",
}: {
  className?: string;
  color?: string;
  accentColor?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 31V9L15 21L24 9V31"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M27 15L34 9V31"
        stroke={accentColor}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
