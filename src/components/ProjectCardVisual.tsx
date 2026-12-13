interface ProjectCardVisualProps {
  id: string;
}

export function ProjectCardVisual({ id }: ProjectCardVisualProps) {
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

    case "sansend":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/12 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-[#F5EFE6]/60">
            <span>S3 MULTIPART</span>
            <span className="text-[#E2C799]">50GB+</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5 my-auto">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`h-4 rounded-sm ${
                  i < 9 ? "bg-[#6B1829]" : i === 9 ? "bg-[#E2C799]" : "bg-[#F5EFE6]/10"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-[#F5EFE6]/55">
            <span>CHUNK 09/12</span>
            <span>REDIS + JWT</span>
          </div>
        </div>
      );

    case "sayn":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/12 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-[#E2C799]">ANDROID IME</span>
            <span className="w-5 h-5 rounded-full bg-[#6B1829] border border-[#E2C799]/60 flex items-center justify-center text-[8px] font-bold text-[#F5EFE6]">
              S
            </span>
          </div>
          <div className="space-y-1.5 my-auto font-mono text-[9px]">
            <div className="px-2 py-1 rounded bg-[#F5EFE6]/5 text-[#F5EFE6]/55 line-through">
              &quot;send it fast pls&quot;
            </div>
            <div className="px-2 py-1 rounded bg-[#6B1829]/45 border border-[#E2C799]/30 text-[#F5EFE6]">
              &quot;Please prioritize delivery.&quot;
            </div>
          </div>
          <span className="text-[8px] font-mono text-[#F5EFE6]/45">12 AI MODES // WORKERS</span>
        </div>
      );

    case "blud":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/12 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono">
            <span className="inline-flex items-center gap-1 text-[#E2C799]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E2C799] animate-pulse" />
              STOMP LIVE
            </span>
            <span className="text-[#F5EFE6]/45">CAMPUS</span>
          </div>
          <div className="space-y-1.5 my-auto">
            <div className="h-2.5 w-3/4 rounded bg-[#6B1829]/70" />
            <div className="h-2.5 w-1/2 rounded bg-[#F5EFE6]/15" />
            <div className="h-2.5 w-5/6 rounded bg-[#E2C799]/30" />
          </div>
          <div className="flex items-center justify-between text-[8px] font-mono text-[#F5EFE6]/55">
            <span>RADIO TICKER</span>
            <span>HEATMAP</span>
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

    case "turfout":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/12 p-3.5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-[#E2C799]">LIVE SCOREBOARD</span>
          <div className="flex items-center justify-between px-2 py-2.5 rounded bg-[#251117] border border-[#F5EFE6]/10 my-auto">
            <span className="font-display text-xl font-bold text-[#F5EFE6]">142/3</span>
            <span className="font-mono text-[9px] text-[#E2C799]">VS</span>
            <span className="font-display text-xl font-bold text-[#F5EFE6]/50">118/6</span>
          </div>
          <span className="text-[8px] font-mono text-[#F5EFE6]/50">CRICKET &bull; FOOTBALL</span>
        </div>
      );

    case "bankitis":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/12 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-[#E2C799]">
            <span>UPI CORE</span>
            <span>PIN LOCK</span>
          </div>
          <div className="flex justify-center gap-1.5 my-auto">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="w-5 h-6 rounded bg-[#251117] border border-[#E2C799]/35 flex items-center justify-center font-mono text-[10px] text-[#E2C799]"
              >
                &bull;
              </span>
            ))}
          </div>
          <span className="text-[8px] font-mono text-[#F5EFE6]/50">PDF / CSV LEDGER</span>
        </div>
      );

    case "reviewguard":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/12 p-3.5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-[#E2C799]">NLP CLASSIFIER</span>
          <div className="space-y-1.5 my-auto">
            <div className="flex justify-between text-[9px] font-mono text-[#F5EFE6]/80">
              <span>AUTHENTICITY</span>
              <span className="text-[#E2C799]">94.2%</span>
            </div>
            <div className="h-2 w-full bg-[#251117] rounded-full overflow-hidden">
              <div className="h-full w-[94%] bg-[#6B1829]" />
            </div>
          </div>
          <span className="text-[8px] font-mono text-[#F5EFE6]/50">SCIKIT-LEARN + FASTAPI</span>
        </div>
      );

    case "hash":
      return (
        <div className="w-full h-36 rounded-lg bg-[#1A0A0E] border border-[#F5EFE6]/12 p-3.5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-[#E2C799]">CONSENSUS LAB</span>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="h-10 rounded border border-[#E2C799]/40 bg-[#6B1829]/30 flex items-center justify-center font-mono text-[8px]">
              BLK #01
            </div>
            <div className="h-10 rounded border border-[#E2C799]/40 bg-[#6B1829]/50 flex items-center justify-center font-mono text-[8px]">
              BLK #02
            </div>
            <div className="h-10 rounded border border-[#E2C799]/70 bg-[#6B1829] flex items-center justify-center font-mono text-[8px]">
              BLK #03
            </div>
          </div>
          <span className="text-[8px] font-mono text-[#F5EFE6]/50">CLOUDFLARE WORKERS</span>
        </div>
      );

    case "sankys":
    case "grubmonkeys":
      return (
        <div className="w-full h-36 rounded-lg bg-gradient-to-br from-[#4A101D] to-[#1A0A0E] border border-[#E2C799]/25 p-3.5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-[#E2C799]">
            {id === "grubmonkeys" ? "THREE.JS 3D DINER" : "BANGALORE BRAND"}
          </span>
          <p className="font-serif italic text-2xl text-[#F5EFE6] my-auto">
            {id === "grubmonkeys" ? "60s Retro 3D" : "Sanky's House"}
          </p>
          <span className="text-[8px] font-mono text-[#F5EFE6]/60">LIVE PRODUCTION SITE</span>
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
