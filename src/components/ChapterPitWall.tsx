
import { useState } from "react";
import { Award, Code2, Trophy } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

export function ChapterPitWall() {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    projects: string[];
  }>({
    name: "Spring Boot 3",
    projects: ["Sansend", "Blud"],
  });

  return (
    <section
      id="pitwall"
      className="border-b border-white/10 bg-[#0A0A0C] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs tracking-widest text-[#D2FF00]">
            05 // THE PIT WALL
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            Interactive Stack &amp; Hackathons
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Skill Matrix */}
          <div className="rounded-2xl border border-white/10 bg-[#141417] p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <span className="flex items-center gap-2 font-mono text-xs text-white">
                <Code2 className="h-4 w-4 text-[#D2FF00]" />
                CLICK ANY SKILL TO INSPECT USAGE
              </span>
              <span className="font-mono text-[11px] text-[#D2FF00]">
                {selectedSkill.name} → {selectedSkill.projects.join(", ")}
              </span>
            </div>

            <div className="space-y-4">
              {SKILL_GROUPS.map((grp) => (
                <div key={grp.group}>
                  <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {grp.group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {grp.items.map((item) => {
                      const active = selectedSkill.name === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setSelectedSkill(item)}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all ${
                            active
                              ? "border-[#D2FF00] bg-[#D2FF00] font-bold text-[#0A0A0C]"
                              : "border-white/10 bg-white/[0.03] text-zinc-200 hover:border-[#D2FF00]/50"
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathon & DSA Log */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#141417] p-6 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#D2FF00]">
                <Trophy className="h-4 w-4" />
                HACKATHON &amp; DSA LOG
              </div>
              <div className="space-y-4">
                <div className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-bold text-white">
                      Fetch.ai / ASI:One Fetch-A-Thon 3.0
                    </span>
                    <span className="text-[#D2FF00]">TEAM F-UPS</span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Built SentinelFlow—5-agent autonomous cybersecurity swarm
                    deployed live on Agentverse.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-bold text-white">
                      18+ Hackathons Shipped
                    </span>
                    <span className="text-[#2997FF]">RAPID PROTOTYPING</span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Experienced taking full-stack &amp; AI architectures from
                    zero to live deployment under 24–48 hour deadlines.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="flex items-center gap-1.5 font-bold text-white">
                      <Award className="h-3.5 w-3.5 text-[#D2FF00]" />
                      Java Data Structures &amp; Algorithms
                    </span>
                    <a
                      href="https://github.com/allanmaaz/LeetCode"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D2FF00] hover:underline"
                    >
                      REPO →
                    </a>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Consistent algorithmic problem solving in Java (arrays,
                    graphs, DP, sliding window, concurrency).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
