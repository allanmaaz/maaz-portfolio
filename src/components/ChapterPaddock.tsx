
import { ArrowUpRight } from "lucide-react";

const LIVE_APPS = [
  { name: "Zwapy", desc: "Student skill-exchange network", url: "https://zwapy.com" },
  { name: "TurfOut", desc: "Live multi-sport scoring", url: "https://turfout.pages.dev" },
  { name: "Bankitis", desc: "Online banking & UPI app", url: "https://bankitis.pages.dev" },
  { name: "ReviewGuard", desc: "Fake review AI detector", url: "https://thetruemava.pages.dev/" },
  { name: "Sanky's", desc: "Bangalore burger brand site", url: "https://sankys.vercel.app" },
  { name: "Grub Monkeys", desc: "3D retro diner website", url: "https://grubmonkeys.netlify.app/" },
  { name: "ExamLab", desc: "Instant exam slip lookup", url: "https://examlab-alq.pages.dev" },
  { name: "Consensus", desc: "Interactive blockchain demo", url: "https://hash.allanmaazimdad.workers.dev" },
];

export function ChapterPaddock({ motionPaused }: { motionPaused: boolean }) {
  return (
    <section id="more" className="border-b border-white/10 bg-[#0A0A0C] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            More Live Apps
          </h2>
          <span className="text-xs text-zinc-400">Tap to open</span>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LIVE_APPS.map((app) => (
            <a
              key={app.name}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141417] p-5 transition-all hover:-translate-y-0.5 hover:border-[#D2FF00]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                    <span className={`h-1.5 w-1.5 rounded-full bg-emerald-400 ${motionPaused ? "" : "animate-pulse"}`} />
                    LIVE
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-[#D2FF00]" />
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-syne)] text-lg font-bold text-white">
                  {app.name}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{app.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
