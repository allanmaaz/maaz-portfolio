
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./AliveIcons";

const FEATURED_WORK = [
  {
    num: "01",
    name: "AIGENTRA",
    hook: "Keeps AI agents from making unauthorized payments.",
    tags: ["Next.js", "TypeScript", "308 Tests"],
    accent: "from-[#D2FF00]/20 to-transparent",
  },
  {
    num: "02",
    name: "Sansend",
    hook: "Send 50GB+ files fast with password & expiry links.",
    tags: ["Java", "Spring Boot", "AWS S3"],
    live: "https://sansend.vercel.app",
    github: "https://github.com/allanmaaz/sansend",
    accent: "from-[#2997FF]/20 to-transparent",
  },
  {
    num: "03",
    name: "SAYN",
    hook: "Voice-to-text & AI writing keyboard built for Android.",
    tags: ["Kotlin", "Flutter", "Cloudflare"],
    github: "https://github.com/allanmaaz/sayn",
    accent: "from-emerald-400/20 to-transparent",
  },
  {
    num: "04",
    name: "Blud",
    hook: "Live campus social app with real-time chat & radio.",
    tags: ["Next.js", "Spring Boot", "WebSockets"],
    live: "https://blud-sage.vercel.app",
    github: "https://github.com/allanmaaz/blud",
    accent: "from-purple-400/20 to-transparent",
  },
  {
    num: "05",
    name: "SentinelFlow",
    hook: "AI security swarm that stops account intruders in 1 tap.",
    tags: ["Python", "Fetch.ai", "Security"],
    live: "https://agentverse.ai/agents/details/agent1qwstka0f7sjyd0ux69zfv9pu66testhc807cdhx8yvav3u0eml7nwptkdfy",
    github: "https://github.com/allanmaaz/sentinal",
    accent: "from-orange-400/20 to-transparent",
  },
];

export function ChapterFlagships({ motionPaused }: { motionPaused: boolean }) {
  return (
    <section id="work" className="border-b border-white/10 bg-[#0A0A0C] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            Selected Work
          </h2>
          <span className="text-xs text-zinc-400">5 Flagship Builds</span>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {FEATURED_WORK.map((item, idx) => (
            <motion.article
              key={item.name}
              initial={motionPaused ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#141417] p-6 transition-all hover:border-[#D2FF00]/60 sm:p-7 ${
                idx === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-40 transition-opacity group-hover:opacity-80`}
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-syne)] text-xl font-extrabold text-[#D2FF00]">
                    {item.num}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[11px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-syne)] text-2xl font-extrabold text-white sm:text-3xl">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-zinc-300 sm:text-base">{item.hook}</p>
              </div>

              <div className="relative mt-6 flex flex-wrap items-center gap-3">
                {item.live && (
                  <a
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#D2FF00] px-4 py-2 text-xs font-bold text-[#0A0A0C] transition-transform hover:scale-[1.03]"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {item.github && (
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-medium text-white hover:border-white/50"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    Code
                  </a>
                )}
                {!item.live && !item.github && (
                  <span className="text-xs font-medium text-zinc-400">
                    Private Repo · Demo on Request
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
