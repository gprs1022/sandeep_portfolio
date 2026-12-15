import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, CheckCircle2, Film, Sparkles } from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { soundManager } from '../utils/audioEffects';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [activeProcessTab, setActiveProcessTab] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            soundManager.playClick();
            onClose();
          }}
          className="fixed inset-0 bg-[#0a0908]/92 backdrop-blur-xl cursor-pointer"
        />

        {/* Ambient Glow */}
        <div className="fixed w-[700px] h-[500px] bg-[#ff6b35]/10 blur-[180px] pointer-events-none rounded-full" />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 30 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-[#121110] border border-[#f4efe6]/12 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[92vh] flex flex-col my-auto"
        >
          {/* Header Action Bar */}
          <div className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 border-b border-[#f4efe6]/10 bg-[#181614]/95 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#ff6b35]/15 border border-[#ff6b35]/30 text-xs font-mono text-[#ff6b35]">
                PROJECT {project.number}
              </span>
              <span className="text-xs text-[#a89f91] font-sans">
                {project.category} • {project.year}
              </span>
            </div>

            <button
              onClick={() => {
                soundManager.playClick();
                onClose();
              }}
              className="w-10 h-10 rounded-full bg-[#24211e] hover:bg-[#ff6b35] text-[#f4efe6] flex items-center justify-center transition-colors group"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
            </button>
          </div>

          {/* Scrollable Modal Content */}
          <div className="overflow-y-auto p-6 sm:p-8 md:p-10 space-y-12">
            
            {/* Title & Hero Area */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl font-serif-title font-bold text-[#f4efe6]">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-[#e5a93b] font-medium font-sans">
                {project.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#a89f91] leading-relaxed max-w-3xl font-sans">
                {project.shortDescription}
              </p>
            </div>

            {/* Final Result / Video Player Viewport */}
            <div className="rounded-2xl overflow-hidden border border-[#f4efe6]/10 bg-[#0a0908] shadow-2xl">
              <div className="aspect-video w-full relative">
                <iframe
                  src={project.videoUrl}
                  title={project.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-4 bg-[#181614] flex items-center justify-between text-xs text-[#a89f91]">
                <span className="flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#ff6b35]" /> Final 2D Master Frame
                </span>
                <span>{project.fps} • {project.duration}</span>
              </div>
            </div>

            {/* 1. THE IDEA (Concept) */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#181614]/80 border border-[#f4efe6]/08 space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#ff6b35] font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>01 — THE IDEA & CONCEPT</span>
              </div>
              <blockquote className="text-lg sm:text-xl font-serif-title italic text-[#f4efe6] border-l-2 border-[#ff6b35] pl-4">
                "{project.heroQuote}"
              </blockquote>
              <p className="text-sm text-[#a89f91] leading-relaxed">
                {project.concept}
              </p>
            </div>

            {/* 2. CHARACTER DESIGN */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#ff6b35] font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>02 — CHARACTER DESIGN</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-6 rounded-2xl overflow-hidden border border-[#f4efe6]/10 aspect-video md:aspect-[4/3] bg-gradient-to-b from-[#f8f5ef] to-[#e6dfd2] p-3 flex items-center justify-center">
                  <img
                    src={project.characterDesign.image}
                    alt={project.characterDesign.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="md:col-span-6 space-y-4">
                  <h3 className="text-xl font-serif-title font-bold text-[#f4efe6]">
                    {project.characterDesign.title}
                  </h3>
                  <p className="text-sm text-[#a89f91] leading-relaxed">
                    {project.characterDesign.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    {project.characterDesign.highlights.map((hl) => (
                      <div key={hl} className="flex items-center gap-2 text-xs text-[#f4efe6]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ff6b35]" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. STORYBOARD BEATS */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#ff6b35] font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>03 — STORYBOARD BEATS</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {project.storyboard.panels.map((panel, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl overflow-hidden bg-[#181614] border border-[#f4efe6]/08 flex flex-col"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-[#0a0908]">
                      <img
                        src={panel.image}
                        alt={panel.frame}
                        className="w-full h-full object-contain hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3">
                      <div className="text-xs font-mono font-bold text-[#e5a93b]">{panel.frame}</div>
                      <div className="text-[11px] text-[#a89f91] mt-1 line-clamp-2">{panel.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. ANIMATION PROCESS BREAKDOWN */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#ff6b35] font-semibold">
                <Layers className="w-4 h-4" />
                <span>04 — ANIMATION PROCESS (SKETCH → FINAL)</span>
              </div>

              {/* Step Tabs */}
              <div className="flex flex-wrap gap-2">
                {project.processSteps.map((step, idx) => (
                  <button
                    key={step.phase}
                    onClick={() => {
                      soundManager.playClick();
                      setActiveProcessTab(idx);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                      activeProcessTab === idx
                        ? 'bg-[#ff6b35] text-[#0a0908]'
                        : 'bg-[#181614] text-[#a89f91] hover:text-[#f4efe6] border border-[#f4efe6]/08'
                    }`}
                  >
                    {step.phase}: {step.title}
                  </button>
                ))}
              </div>

              {/* Active Tab Preview */}
              <div className="p-6 rounded-2xl bg-[#181614] border border-[#f4efe6]/08 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 aspect-video rounded-xl overflow-hidden border border-[#f4efe6]/10 bg-[#0a0908]">
                  <img
                    src={project.processSteps[activeProcessTab]?.image}
                    alt={project.processSteps[activeProcessTab]?.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="md:col-span-5 space-y-3">
                  <span className="text-xs font-mono text-[#ff6b35] uppercase font-bold">
                    {project.processSteps[activeProcessTab]?.phase}
                  </span>
                  <h4 className="text-xl font-serif-title font-bold text-[#f4efe6]">
                    {project.processSteps[activeProcessTab]?.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#a89f91] leading-relaxed">
                    {project.processSteps[activeProcessTab]?.description}
                  </p>
                </div>
              </div>
            </div>

            {/* 5. CRAFT & TOOLKIT */}
            <div className="pt-6 border-t border-[#f4efe6]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs uppercase tracking-wider text-[#a89f91] mr-2">Discipline:</span>
                {project.techniques.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-[#24211e] text-[11px] text-[#f4efe6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
