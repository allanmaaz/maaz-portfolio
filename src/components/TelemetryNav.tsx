
import { useState } from "react";
import { Pause, Play } from "lucide-react";

interface TelemetryNavProps {
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export function TelemetryNav({ motionPaused, onToggleMotion }: TelemetryNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0C]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#D2FF00]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D2FF00] font-[family-name:var(--font-syne)] text-sm font-extrabold text-[#0A0A0C]">
            M
          </span>
          <span className="font-[family-name:var(--font-syne)] text-sm font-bold tracking-wider text-white">
            MAAZ
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 sm:flex">
          <a href="#story" className="text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-[#D2FF00]">
            Story
          </a>
          <a href="#work" className="text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-[#D2FF00]">
            Work
          </a>
          <a href="#more" className="text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-[#D2FF00]">
            Live Apps
          </a>
          <a href="#contact" className="text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-[#D2FF00]">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionPaused ? "Play animations" : "Pause animations"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-[#D2FF00]"
          >
            {motionPaused ? <Play className="h-3.5 w-3.5 text-[#D2FF00]" /> : <Pause className="h-3.5 w-3.5 text-[#D2FF00]" />}
          </button>

          <a
            href="/Mohammed_Maaz_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#D2FF00] px-4 py-1.5 text-xs font-bold tracking-wide text-[#0A0A0C] transition-transform hover:scale-[1.03]"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-8 items-center rounded-full border border-white/15 px-3 text-xs text-zinc-300 sm:hidden"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-3 border-t border-white/10 bg-[#0A0A0C] px-4 py-4 sm:hidden">
          <a href="#story" onClick={() => setMenuOpen(false)} className="text-sm text-zinc-300 hover:text-[#D2FF00]">Story</a>
          <a href="#work" onClick={() => setMenuOpen(false)} className="text-sm text-zinc-300 hover:text-[#D2FF00]">Work</a>
          <a href="#more" onClick={() => setMenuOpen(false)} className="text-sm text-zinc-300 hover:text-[#D2FF00]">Live Apps</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="text-sm text-zinc-300 hover:text-[#D2FF00]">Contact</a>
        </div>
      )}
    </header>
  );
}
