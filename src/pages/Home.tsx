import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { Introduction } from '../components/Introduction';
import { ShowreelSection } from '../components/ShowreelSection';
import { SelectedStories } from '../components/SelectedStories';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { CharacterGallery } from '../components/CharacterGallery';
import { YoutubeSection } from '../components/YoutubeSection';
import { EducatorSection } from '../components/EducatorSection';
import { AboutSection } from '../components/AboutSection';
import { InstagramFeed } from '../components/InstagramFeed';
import { ContactSection } from '../components/ContactSection';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { ShowreelModal } from '../components/ShowreelModal';
import type { Project } from '../data/portfolioData';

export const Home: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0a0908]">
      {/* 1. HERO SECTION */}
      <Hero onOpenShowreel={() => setShowreelOpen(true)} />

      {/* 2. INTRODUCTION */}
      <Introduction />

      {/* 3. SHOWREEL SECTION */}
      <ShowreelSection onOpenShowreel={() => setShowreelOpen(true)} />

      {/* 4. SELECTED STORIES */}
      <SelectedStories onSelectProject={(project) => setSelectedProject(project)} />

      {/* 5. PROCESS TIMELINE */}
      <ProcessTimeline />

      {/* 6. CHARACTER GALLERY */}
      <CharacterGallery />

      {/* 7. YOUTUBE CREATOR */}
      <YoutubeSection />

      {/* 8. EDUCATOR / TELEGRAM */}
      <EducatorSection />

      {/* 9. ABOUT & TOOLKIT */}
      <AboutSection />

      {/* 10. INSTAGRAM FEED */}
      <InstagramFeed />

      {/* 11. CONTACT SECTION */}
      <ContactSection />

      {/* Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />
    </main>
  );
};
