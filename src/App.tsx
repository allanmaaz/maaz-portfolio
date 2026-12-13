import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { CollageSection } from "@/components/CollageSection";
import { TrackSplitSection } from "@/components/TrackSplitSection";
import { HallOfFameSection } from "@/components/HallOfFameSection";
import { StackSection } from "@/components/StackSection";
import { FooterSection } from "@/components/FooterSection";
import { ResumePinModal } from "@/components/ResumePinModal";
import type { ProjectCategory } from "@/data/portfolio";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [resumePinOpen, setResumePinOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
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
