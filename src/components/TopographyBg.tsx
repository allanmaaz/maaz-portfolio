import { motion } from "framer-motion";

interface TopographyBgProps {
  variant?: "light" | "dark";
  className?: string;
}

const CONTOUR_PATHS = [
  {
    d: "M-120 180 C 120 90, 310 240, 480 150 C 640 65, 820 40, 1020 140 C 1210 235, 1340 120, 1560 190",
    animate: { x: [0, 26, -18, 0], y: [0, -18, 14, 0], rotate: [0, 0.8, -0.6, 0] },
    duration: 21,
  },
  {
    d: "M-120 340 C 140 280, 260 440, 460 360 C 690 270, 790 190, 1010 280 C 1200 355, 1350 260, 1560 320",
    animate: { x: [0, -24, 20, 0], y: [0, 16, -20, 0], rotate: [0, -0.9, 0.7, 0] },
    duration: 27,
  },
  {
    d: "M-120 540 C 80 470, 260 620, 470 530 C 650 450, 810 410, 1020 510 C 1220 605, 1350 490, 1560 560",
    animate: { x: [0, 20, -26, 0], y: [0, 22, -12, 0], rotate: [0, 0.6, -0.8, 0] },
    duration: 23,
  },
  {
    d: "M-120 760 C 190 670, 350 820, 560 720 C 750 630, 920 640, 1140 740 C 1300 810, 1410 710, 1560 770",
    animate: { x: [0, -22, 16, 0], y: [0, -16, 20, 0], rotate: [0, -0.7, 0.5, 0] },
    duration: 29,
  },
];

const CONTOUR_ELLIPSES = [
  {
    cx: 260,
    cy: 240,
    rx: 145,
    ry: 82,
    baseRotate: -18,
    animate: { x: [0, 28, -16, 0], y: [0, -22, 18, 0], rotate: [-18, -11, -24, -18], scale: [1, 1.05, 0.96, 1] },
    duration: 19,
  },
  {
    cx: 1160,
    cy: 620,
    rx: 180,
    ry: 95,
    baseRotate: 24,
    animate: { x: [0, -26, 18, 0], y: [0, 20, -22, 0], rotate: [24, 30, 17, 24], scale: [1, 0.95, 1.06, 1] },
    duration: 25,
  },
];

const CONTOUR_BLOBS = [
  {
    d: "M1080 120 C 1170 70, 1290 110, 1310 210 C 1325 290, 1220 350, 1130 310 C 1045 270, 1005 160, 1080 120 Z",
    animate: { x: [0, -24, 18, 0], y: [0, 22, -16, 0], rotate: [0, 6, -5, 0], scale: [1, 1.06, 0.96, 1] },
    duration: 24,
  },
  {
    d: "M80 650 C 170 610, 280 660, 290 740 C 300 815, 200 855, 115 820 C 40 790, 10 680, 80 650 Z",
    animate: { x: [0, 22, -18, 0], y: [0, -18, 22, 0], rotate: [0, -7, 5, 0], scale: [1, 0.96, 1.05, 1] },
    duration: 31,
  },
];

export function TopographyBg({ variant = "light", className = "" }: TopographyBgProps) {
  const stroke = variant === "light" ? "rgba(74, 16, 29, 0.08)" : "rgba(245, 239, 230, 0.07)";
  const fillBlob = variant === "light" ? "rgba(107, 24, 41, 0.045)" : "rgba(226, 199, 153, 0.04)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <svg
        className="h-full w-full object-cover"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {CONTOUR_PATHS.map((item, idx) => (
          <motion.path
            key={`path-${idx}`}
            d={item.d}
            stroke={stroke}
            strokeWidth="1.2"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={item.animate}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        ))}

        {CONTOUR_ELLIPSES.map((item, idx) => (
          <motion.ellipse
            key={`ellipse-${idx}`}
            cx={item.cx}
            cy={item.cy}
            rx={item.rx}
            ry={item.ry}
            stroke={stroke}
            strokeWidth="1"
            style={{ transformOrigin: `${item.cx}px ${item.cy}px` }}
            initial={{ rotate: item.baseRotate }}
            animate={item.animate}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        ))}

        {CONTOUR_BLOBS.map((item, idx) => (
          <motion.path
            key={`blob-${idx}`}
            d={item.d}
            fill={fillBlob}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={item.animate}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}
