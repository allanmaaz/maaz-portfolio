
import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  Database,
  KeyRound,
  Radio,
  ShieldCheck,
  Smartphone,
  UploadCloud,
} from "lucide-react";

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export function AigentraFlowVisual() {
  const [activeStep, setActiveStep] = useState(1);
  const steps = [
    { id: 0, label: "LLM Proposes", detail: "Zero payment tools or keys in model context" },
    { id: 1, label: "Authority Gate", detail: "Deterministic policy & cart tamper validation" },
    { id: 2, label: "PayPal Executes", detail: "Orders v2 sandbox capture only after gate" },
    { id: 3, label: "Ed25519 Proves", detail: "RFC 8785 canonical ledger · 308/308 tests green" },
  ];

  return (
    <div className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5 text-[#D2FF00]">
          <ShieldCheck className="h-3.5 w-3.5" />
          PROTOCOL PIPELINE (CLICK STEP)
        </span>
        <span>308 / 308 GREEN</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map((s) => {
          const active = activeStep === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveStep(s.id)}
              className={`rounded-lg border p-2.5 text-left transition-all ${
                active
                  ? "border-[#D2FF00] bg-[#D2FF00]/10 text-white"
                  : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25"
              }`}
            >
              <div className="font-mono text-[10px] text-[#D2FF00]">
                0{s.id + 1}
              </div>
              <div className="mt-0.5 text-xs font-semibold">{s.label}</div>
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-xs text-zinc-200">
        <KeyRound className="h-3.5 w-3.5 shrink-0 text-[#D2FF00]" />
        <span>{steps[activeStep].detail}</span>
      </div>
    </div>
  );
}

export function SansendChunkVisual({ paused }: { paused: boolean }) {
  const chunks = [92, 100, 78, 100, 64, 88];
  return (
    <div className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5 text-[#D2FF00]">
          <UploadCloud className="h-3.5 w-3.5" />
          S3 MULTIPART CHUNK STREAM
        </span>
        <span>50GB+ READY · REDIS 5/HR</span>
      </div>
      <div className="grid grid-cols-6 gap-2">
        {chunks.map((pct, i) => (
          <div key={i} className="space-y-1">
            <div className="h-12 w-full overflow-hidden rounded bg-white/5 p-0.5">
              <motion.div
                className="w-full rounded-sm bg-[#D2FF00]"
                initial={{ height: `${pct}%` }}
                animate={
                  paused
                    ? { height: `${pct}%` }
                    : { height: [`${pct}%`, "100%", `${Math.max(45, pct - 20)}%`, `${pct}%`] }
                }
                transition={{
                  duration: 2.8 + i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
            <div className="text-center font-mono text-[9px] text-zinc-500">
              P{i + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SaynModeVisual() {
  const modes = ["Professional", "Concise", "Grammar Fix", "Translate", "Confident", "Academic"];
  const [selected, setSelected] = useState(0);

  return (
    <div className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5 text-[#D2FF00]">
          <Smartphone className="h-3.5 w-3.5" />
          ANDROID IME &amp; OVERLAY (12 MODES)
        </span>
        <span>KOTLIN + CF WORKERS</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {modes.map((m, idx) => (
          <button
            key={m}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors ${
              selected === idx
                ? "bg-[#D2FF00] font-bold text-[#0A0A0C]"
                : "border border-white/10 bg-white/5 text-zinc-300 hover:border-white/30"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="mt-3 font-mono text-[11px] text-zinc-300">
        Active Mode:{" "}
        <span className="text-[#D2FF00]">{modes[selected]}</span> → Routed via
        Gemini / OpenAI / Groq fallback gateway
      </div>
    </div>
  );
}

export function BludPulseVisual({ paused }: { paused: boolean }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5 text-[#D2FF00]">
          <Radio className="h-3.5 w-3.5" />
          STOMP WEBSOCKET CHANNEL
        </span>
        <span>SPRING BOOT + NEXT.JS</span>
      </div>
      <div className="flex items-center gap-3">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => (
          <motion.div
            key={bar}
            className="h-8 flex-1 rounded-full bg-[#2997FF]"
            animate={
              paused
                ? { scaleY: 0.5 }
                : { scaleY: [0.35, 1, 0.45, 0.85, 0.35] }
            }
            transition={{
              duration: 1.4,
              delay: bar * 0.12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <div className="mt-2 font-mono text-[11px] text-zinc-400">
        Live Campus Feed · Radio Ticker · Activity Heatmap
      </div>
    </div>
  );
}

export function SentinelSwarmVisual({ paused }: { paused: boolean }) {
  const agents = ["Detector", "Correlator", "Responder", "Revoker", "Auditor"];
  return (
    <div className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5 text-[#D2FF00]">
          <Cpu className="h-3.5 w-3.5" />
          5-AGENT FETCH.AI SWARM
        </span>
        <span>SHA-256 VERIFIED</span>
      </div>
      <div className="flex items-center justify-between gap-1.5">
        {agents.map((a, i) => (
          <div key={a} className="flex flex-1 flex-col items-center gap-1.5">
            <motion.div
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D2FF00]/50 bg-[#D2FF00]/10 font-mono text-[10px] text-[#D2FF00]"
              animate={paused ? {} : { scale: [1, 1.08, 1] }}
              transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
            >
              {i === 4 ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Database className="h-3 w-3" />}
            </motion.div>
            <span className="font-mono text-[9px] text-zinc-400">{a}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
