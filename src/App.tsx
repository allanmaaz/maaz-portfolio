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
import type { ProjectCategory } from "@/data/portfolio";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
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
      <FooterSection />
    </MotionConfig>
  );
}
