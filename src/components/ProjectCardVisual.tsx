interface ProjectCardVisualProps {
  id: string;
}

export const PROJECT_SCREENSHOTS: Record<string, string> = {
  sansend: "/projects/sansend.jpg",
  sayn: "/projects/sayn.jpg",
  blud: "/projects/blud.jpg",
  turfout: "/projects/turfout.jpg",
  bankitis: "/projects/bankitis.jpg",
  reviewguard: "/projects/reviewguard.jpg",
  hash: "/projects/hash.jpg",
  sankys: "/projects/sankys.jpg",
  grubmonkeys: "/projects/grubmonkeys.jpg",
};

export function ProjectCardVisual({ id }: ProjectCardVisualProps) {
  const screenshot = PROJECT_SCREENSHOTS[id];

  if (screenshot) {
    return (
      <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/15 overflow-hidden relative group-hover:border-[#E2C799]/55 transition-colors">
        <img
          src={screenshot}
          alt={`${id} live preview`}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0A0E]/55 via-transparent to-transparent"
        />
      </div>
    );
  }

  switch (id) {
    case "aigentra":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#E2C799]/25 p-3.5 flex flex-col justify-between overflow-hidden group-hover:border-[#E2C799]/60 transition-colors">
          <div className="flex items-center justify-between text-[9px] font-mono text-[#E2C799]">
            <span>POLICY GATE</span>
            <span className="px-1.5 py-0.5 bg-[#6B1829] text-[#F5EFE6] rounded">Ed25519</span>
          </div>
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#F5EFE6]/70">
              <span>LLM_TOOL_ACCESS</span>
              <span className="text-[#9E2A42] font-bold">BLOCKED</span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-[#F5EFE6]/90">
              <span>RFC_8785_SIG</span>
              <span className="text-[#E2C799] font-bold">VERIFIED</span>
            </div>
          </div>
          <div className="h-1.5 w-full bg-[#251117] rounded-full overflow-hidden">
            <div className="h-full w-full bg-gradient-to-r from-[#6B1829] to-[#E2C799]" />
          </div>
        </div>
      );

    case "sentinelflow":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#E2C799]/20 p-3 flex items-center justify-center">
          <svg viewBox="0 0 180 100" fill="none" className="w-full h-full" aria-hidden="true">
            <line x1="90" y1="50" x2="34" y2="24" stroke="#6B1829" strokeWidth="1.8" />
            <line x1="90" y1="50" x2="146" y2="24" stroke="#6B1829" strokeWidth="1.8" />
            <line x1="90" y1="50" x2="34" y2="78" stroke="#6B1829" strokeWidth="1.8" />
            <line x1="90" y1="50" x2="146" y2="78" stroke="#E2C799" strokeWidth="1.8" />
            <circle cx="90" cy="50" r="11" fill="#6B1829" stroke="#E2C799" strokeWidth="2" />
            <circle cx="34" cy="24" r="6" fill="#251117" stroke="#E2C799" strokeWidth="1.5" />
            <circle cx="146" cy="24" r="6" fill="#251117" stroke="#E2C799" strokeWidth="1.5" />
            <circle cx="34" cy="78" r="6" fill="#251117" stroke="#E2C799" strokeWidth="1.5" />
            <circle cx="146" cy="78" r="6" fill="#E2C799" />
            <text x="90" y="53" textAnchor="middle" fill="#F5EFE6" fontSize="7" fontFamily="monospace">5x</text>
          </svg>
        </div>
      );

    case "zwapy":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/12 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-[#E2C799]">
            <span>SKILL COINS</span>
            <span>0ms RT</span>
          </div>
          <div className="flex items-center gap-2 my-auto">
            <div className="w-9 h-9 rounded-lg bg-[#6B1829] flex items-center justify-center font-display text-sm font-bold text-[#F5EFE6]">
              Z
            </div>
            <div className="space-y-1 flex-1">
              <div className="h-2 w-4/5 rounded bg-[#E2C799]/50" />
              <div className="h-2 w-3/5 rounded bg-[#F5EFE6]/15" />
            </div>
          </div>
          <span className="text-[8px] font-mono text-[#F5EFE6]/50">GEMINI EXAM VERIFIER</span>
        </div>
      );

    default:
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/12 p-3.5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-[#E2C799]">PORTAL SYSTEM</span>
          <div className="space-y-1.5 my-auto">
            <div className="h-3 w-2/3 rounded bg-[#6B1829]" />
            <div className="h-2.5 w-full rounded bg-[#F5EFE6]/12" />
            <div className="h-2.5 w-4/5 rounded bg-[#E2C799]/25" />
          </div>
          <span className="text-[8px] font-mono text-[#F5EFE6]/50">REACT + CLOUDFLARE</span>
        </div>
      );
  }
}
