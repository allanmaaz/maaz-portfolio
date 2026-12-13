interface TopographyBgProps {
  variant?: "light" | "dark";
  className?: string;
}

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
        <path
          d="M-80 180 C 120 90, 310 240, 480 150 C 640 65, 820 40, 1020 140 C 1210 235, 1340 120, 1520 190"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M-60 340 C 140 280, 260 440, 460 360 C 690 270, 790 190, 1010 280 C 1200 355, 1350 260, 1500 320"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M-100 540 C 80 470, 260 620, 470 530 C 650 450, 810 410, 1020 510 C 1220 605, 1350 490, 1510 560"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M-40 760 C 190 670, 350 820, 560 720 C 750 630, 920 640, 1140 740 C 1300 810, 1410 710, 1540 770"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <ellipse
          cx="260"
          cy="240"
          rx="145"
          ry="82"
          transform="rotate(-18 260 240)"
          stroke={stroke}
          strokeWidth="1"
        />
        <ellipse
          cx="1160"
          cy="620"
          rx="180"
          ry="95"
          transform="rotate(24 1160 620)"
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M1080 120 C 1170 70, 1290 110, 1310 210 C 1325 290, 1220 350, 1130 310 C 1045 270, 1005 160, 1080 120 Z"
          fill={fillBlob}
        />
        <path
          d="M80 650 C 170 610, 280 660, 290 740 C 300 815, 200 855, 115 820 C 40 790, 10 680, 80 650 Z"
          fill={fillBlob}
        />
      </svg>
    </div>
  );
}
