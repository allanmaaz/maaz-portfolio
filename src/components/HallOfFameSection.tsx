import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  FLAGSHIP_PROJECTS,
  PADDOCK_PROJECTS,
} from "@/data/portfolio";
import { ProjectModal, type HallOfFameItem } from "./ProjectModal";
import { ProjectCardVisual } from "./ProjectCardVisual";

function mapFlagshipCategory(cat: string): string {
  if (cat.includes("AI") || cat.includes("Agent")) return "AI & Agents";
  if (cat.includes("WebSockets") || cat.includes("Fintech")) return "Fintech & Real-Time";
  return "Full-Stack & Systems";
}

const ALL_HOF_ITEMS: HallOfFameItem[] = [
  ...FLAGSHIP_PROJECTS.map((p) => ({
    id: p.id,
    name: p.name,
    year: "2026",
    subtitle: p.tagline,
    category: mapFlagshipCategory(p.category),
    description: p.summary,
    highlights: p.highlights,
    stack: p.stack,
    liveUrl: p.liveUrl,
    githubUrl: p.githubUrl,
    badge: p.badge,
  })),
  ...PADDOCK_PROJECTS.map((p) => ({
    id: p.id,
    name: p.name,
    year: p.category === "Client Work" ? "2025" : "2026",
    subtitle: p.subtitle,
    category: p.category,
    description: p.description,
    stack: p.stack,
    liveUrl: p.liveUrl,
    githubUrl: p.githubUrl,
    badge: p.status,
  })),
];

const STAGGER_ALIGNMENTS = [
  "self-start mt-2",
  "self-end mb-4",
  "self-center",
  "self-start mt-8",
  "self-end mb-2",
];

export function HallOfFameSection() {
  const [selectedProject, setSelectedProject] = useState<HallOfFameItem | null>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: desktopStageRef,
    offset: ["start start", "end end"],
  });

  // Cards enter from the right side and glide smoothly across under PROJECTS HALL OF FAME
  const trackX = useTransform(scrollYProgress, [0, 1], ["14%", "-74%"]);

  return (
    <section
      id="hall-of-fame"
      className="relative w-full bg-[#1A0A0E] text-[#F5EFE6]"
    >
      {/* Desktop Sticky Horizontal-Gliding Hall of Fame */}
      <div ref={desktopStageRef} className="hidden md:block relative h-[320vh]">
        <div className="sticky top-0 h-screen-safe w-full overflow-hidden flex flex-col justify-between pt-20 pb-10 px-8">
          <div className="max-w-[1380px] w-full mx-auto flex items-end justify-between gap-8 pb-6 border-b border-[#F5EFE6]/12 shrink-0">
            <h2 className="leading-[0.88] uppercase">
              <span className="block font-display text-4xl lg:text-6xl font-bold text-[#F5EFE6]">
                PROJECTS
              </span>
              <span className="block font-serif text-4xl lg:text-6xl font-normal text-[#E2C799]">
                HALL OF FAME
              </span>
            </h2>

            <p className="text-sm text-[#F5EFE6]/70 max-w-sm leading-relaxed">
              From deterministic AI financial authority layers to 50GB+ distributed file engines and live client launches, every build is engineered for production.
            </p>
          </div>

          {/* Horizontal-Gliding Notched Cards Track */}
          <div className="flex-1 flex items-center overflow-hidden">
            <motion.div
              style={{ x: trackX }}
              className="flex items-center gap-16 lg:gap-24 px-10 h-[62vh] w-max"
            >
              {ALL_HOF_ITEMS.map((item, idx) => {
                const align = STAGGER_ALIGNMENTS[idx % STAGGER_ALIGNMENTS.length];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className={`group text-left relative w-72 lg:w-80 shrink-0 bg-[#F5EFE6]/12 hover:bg-[#E2C799] p-[1px] transition-all duration-300 hover:-translate-y-2 notched-card cursor-pointer ${align}`}
                  >
                    <div className="bg-[#251117] h-full w-full p-5 flex flex-col justify-between min-h-[260px] notched-card">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#F5EFE6]/50 group-hover:text-[#E2C799] transition-colors">
                          {item.badge}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#F5EFE6]/35 group-hover:text-[#E2C799] transition-colors" />
                      </div>

                      <div className="my-4">
                        <ProjectCardVisual id={item.id} />
                      </div>

                      <div className="flex items-end justify-between gap-2 pr-4">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#F5EFE6]/45 truncate">
                          {item.stack.slice(0, 2).join(" • ")}
                        </span>
                        <div className="flex items-baseline gap-1.5 shrink-0">
                          <span className="font-sans text-xs font-semibold text-[#F5EFE6]">
                            {item.name}
                          </span>
                          <span className="font-mono text-[11px] font-bold text-[#E2C799]">
                            {item.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Staggered Slide-In from Right */}
      <div className="md:hidden pt-20 pb-24 px-5 overflow-hidden">
        <div className="flex flex-col gap-5 pb-10 border-b border-[#F5EFE6]/12">
          <h2 className="leading-[0.88] uppercase">
            <span className="block font-display text-4xl font-bold text-[#F5EFE6]">
              PROJECTS
            </span>
            <span className="block font-serif text-4xl font-normal text-[#E2C799]">
              HALL OF FAME
            </span>
          </h2>
          <p className="text-sm text-[#F5EFE6]/70 leading-relaxed">
            From deterministic AI financial authority layers to 50GB+ distributed file engines and live client launches.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 pt-10">
          {ALL_HOF_ITEMS.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedProject(item)}
              initial={{ opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group text-left relative bg-[#F5EFE6]/12 hover:bg-[#E2C799] p-[1px] transition-colors duration-300 notched-card cursor-pointer"
            >
              <div className="bg-[#251117] h-full w-full p-5 flex flex-col justify-between notched-card">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#F5EFE6]/50">
                    {item.badge}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F5EFE6]/35" />
                </div>

                <div className="my-4">
                  <ProjectCardVisual id={item.id} />
                </div>

                <div className="flex items-end justify-between gap-2 pr-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#F5EFE6]/45 truncate">
                    {item.stack.slice(0, 2).join(" • ")}
                  </span>
                  <div className="flex items-baseline gap-1.5 shrink-0">
                    <span className="font-sans text-xs font-semibold text-[#F5EFE6]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#E2C799]">
                      {item.year}
                    </span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
