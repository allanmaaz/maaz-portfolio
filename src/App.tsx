import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { IntroLoader } from "@/components/IntroLoader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { CollageSection } from "@/components/CollageSection";
import { TrackSplitSection } from "@/components/TrackSplitSection";
import { HallOfFameSection } from "@/components/HallOfFameSection";
import { StackSection } from "@/components/StackSection";
import { FooterSection } from "@/components/FooterSection";
import { ResumePinModal } from "@/components/ResumePinModal";
import { ROUTE_TO_SECTION } from "@/lib/navigation";
import type { ProjectCategory } from "@/data/portfolio";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [resumePinOpen, setResumePinOpen] = useState(false);

  // Sync initial path & browser back/forward buttons without # hashes
  useEffect(() => {
    const syncPath = () => {
      const path = window.location.pathname;
      if (path === "/" || path === "/hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const id = ROUTE_TO_SECTION[path];
      if (id) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };

    if (window.location.pathname !== "/") {
      setTimeout(syncPath, 150);
    }

    window.addEventListener("popstate", syncPath);
    return () => window.removeEventListener("popstate", syncPath);
  }, []);

  // Reload from top ("/") whenever crossing between mobile (<640px) and desktop (>=640px)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const handleBreakpointChange = () => {
      window.location.href = "/";
    };
    mq.addEventListener("change", handleBreakpointChange);
    return () => mq.removeEventListener("change", handleBreakpointChange);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <IntroLoader />
      <Navbar onOpenResume={() => setResumePinOpen(true)} />
      <main>
        <HeroSection />
        <ManifestoSection />
        <CollageSection />
        <TrackSplitSection onSelectTrack={setActiveCategory} />
        <HallOfFameSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <StackSection />
      </main>
      <FooterSection onOpenResume={() => setResumePinOpen(true)} />
      <ResumePinModal
        open={resumePinOpen}
        onClose={() => setResumePinOpen(false)}
      />
    </MotionConfig>
  );
}
