import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  FLAGSHIP_PROJECTS,
  PADDOCK_PROJECTS,
  type ProjectCategory,
} from "@/data/portfolio";
import { ProjectModal, type HallOfFameItem } from "./ProjectModal";
import { ProjectCardVisual } from "./ProjectCardVisual";

interface HallOfFameSectionProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (cat: ProjectCategory) => void;
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & Agents",
  "Full-Stack & Systems",
  "Fintech & Real-Time",
  "Client Work",
];

function mapFlagshipCategory(cat: string): Exclude<ProjectCategory, "All"> {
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

export function HallOfFameSection({
  activeCategory,
  onSelectCategory,
}: HallOfFameSectionProps) {
  const [selectedProject, setSelectedProject] = useState<HallOfFameItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? ALL_HOF_ITEMS
      : ALL_HOF_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="hall-of-fame"
      className="relative w-full bg-[#1A0A0E] text-[#F5EFE6] pt-20 pb-32 sm:pb-40 px-5 sm:px-8"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#F5EFE6]/12">
          <h2 className="leading-[0.88] uppercase">
            <span className="block font-display text-4xl sm:text-6xl font-bold text-[#F5EFE6]">
              PROJECTS
            </span>
            <span className="block font-serif text-4xl sm:text-6xl font-normal text-[#E2C799]">
              HALL OF FAME
            </span>
          </h2>

          <p className="text-sm text-[#F5EFE6]/70 max-w-sm leading-relaxed">
            From deterministic AI financial authority layers to 50GB+ distributed file engines and live client launches, every build is engineered for production.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 py-8">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`font-mono text-[11px] uppercase tracking-wider px-3.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#6B1829] text-[#F5EFE6] border-[#E2C799]/50 font-bold"
                    : "bg-transparent text-[#F5EFE6]/70 border-[#F5EFE6]/15 hover:border-[#E2C799]/50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:pb-16">
          {filtered.map((item, idx) => {
            const isStaggered = idx % 4 === 1 || idx % 4 === 3;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedProject(item)}
                className={`group text-left relative bg-[#F5EFE6]/12 hover:bg-[#E2C799] p-[1px] transition-colors duration-300 notched-card cursor-pointer ${
                  isStaggered ? "lg:translate-y-12" : ""
                }`}
              >
                <div className="bg-[#251117] h-full w-full p-5 flex flex-col justify-between min-h-[250px] notched-card">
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
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
