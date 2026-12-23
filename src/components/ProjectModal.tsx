import { useEffect, useRef } from "react";
import { X, ArrowUpRight, Code2, CheckCircle2 } from "lucide-react";
import { PROJECT_SCREENSHOTS } from "./ProjectCardVisual";

export interface HallOfFameItem {
  id: string;
  name: string;
  year: string;
  subtitle: string;
  category: string;
  description: string;
  highlights?: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  badge: string;
}

interface ProjectModalProps {
  project: HallOfFameItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    } else if (!project && dialog.open) {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }
  }, [project]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="project-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl bg-[#251117] text-[#F5EFE6] border border-[#E2C799]/40 p-0 shadow-2xl notched-card"
    >
      {project && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-[#F5EFE6]/10 pb-5">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 bg-[#6B1829] text-[#F5EFE6] font-bold">
                  {project.badge}
                </span>
                <span className="font-mono text-[11px] text-[#E2C799]/75">
                  {project.category} {"//"} {project.year}
                </span>
              </div>
              <h3
                id="project-modal-title"
                className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#F5EFE6]"
              >
                {project.name}
              </h3>
              <p className="font-serif italic text-lg text-[#E2C799] mt-0.5">
                {project.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#F5EFE6]/15 text-[#F5EFE6] hover:border-[#E2C799] hover:text-[#E2C799] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {PROJECT_SCREENSHOTS[project.id] && (
            <div className="w-full aspect-[16/9] rounded-lg overflow-hidden border border-[#F5EFE6]/15 bg-[#1A0A0E]">
              <img
                src={PROJECT_SCREENSHOTS[project.id]}
                alt={`${project.name} screenshot`}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}

          <p className="text-sm sm:text-base text-[#F5EFE6]/85 leading-relaxed">
            {project.description}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-2.5 bg-[#1A0A0E] border border-[#F5EFE6]/10 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E2C799]">
                ARCHITECTURE HIGHLIGHTS
              </p>
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5EFE6]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#E2C799] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-1 bg-[#F5EFE6]/5 border border-[#F5EFE6]/12 text-[#F5EFE6]/90"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#F5EFE6]/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#6B1829] hover:bg-[#821E32] text-[#F5EFE6] font-display font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg transition-transform active:scale-95"
              >
                <span>Live Deployment</span>
                <ArrowUpRight className="w-4 h-4 text-[#E2C799]" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F5EFE6]/20 hover:border-[#E2C799] text-[#F5EFE6] font-display font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors"
              >
                <Code2 className="w-4 h-4 text-[#E2C799]" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
