import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers, Sparkles, Film } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { soundManager } from '../utils/audioEffects';

export const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeProcessTab, setActiveProcessTab] = useState(0);

  const project = FEATURED_PROJECTS.find((p) => p.id === id) || FEATURED_PROJECTS[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen pt-32 text-center">
        <h1 className="text-2xl text-[#f4efe6]">Project not found</h1>
        <Link to="/work" className="text-[#ff6b35] underline mt-4 inline-block">Return to Work</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8 bg-[#0a0908]">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Back Link */}
        <button
          onClick={() => {
            soundManager.playClick();
            navigate(-1);
          }}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#a89f91] hover:text-[#ff6b35] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO PREVIOUS</span>
        </button>

        {/* Project Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#ff6b35]/15 border border-[#ff6b35]/30 text-xs font-mono text-[#ff6b35]">
              PROJECT {project.number}
            </span>
            <span className="text-xs font-mono text-[#e5a93b]">
              {project.category}
            </span>
            <span className="text-xs font-mono text-[#a89f91]">
              {project.year} • {project.fps}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
            {project.title}
          </h1>

          <p className="text-xl text-[#e5a93b] font-medium font-sans">
            {project.subtitle}
          </p>

          <p className="text-base sm:text-lg text-[#a89f91] leading-relaxed max-w-3xl font-sans">
            {project.shortDescription}
          </p>
        </div>

        {/* Main Video Viewport */}
        <div className="rounded-3xl overflow-hidden border border-[#f4efe6]/12 bg-[#080706] shadow-2xl">
          <div className="aspect-video w-full">
            <iframe
              src={project.videoUrl}
              title={project.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="p-4 bg-[#141210] flex items-center justify-between text-xs text-[#a89f91]">
            <span className="flex items-center gap-2">
              <Film className="w-4 h-4 text-[#ff6b35]" /> Final 2D Master
            </span>
            <span>Duration: {project.duration}</span>
          </div>
        </div>

        {/* 1. THE IDEA */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#121110] border border-[#f4efe6]/08 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#ff6b35] font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>01 — THE IDEA & CONCEPT</span>
          </div>
          <blockquote className="text-xl sm:text-2xl font-serif-title italic text-[#f4efe6] border-l-2 border-[#ff6b35] pl-4">
            "{project.heroQuote}"
          </blockquote>
          <p className="text-sm sm:text-base text-[#a89f91] leading-relaxed">
            {project.concept}
          </p>
        </div>

        {/* 2. CHARACTER DESIGN */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#ff6b35] font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>02 — CHARACTER DESIGN</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 rounded-2xl overflow-hidden border border-[#f4efe6]/10 aspect-[4/3] bg-gradient-to-b from-[#f8f5ef] to-[#e6dfd2] p-3 flex items-center justify-center">
              <img
                src={project.characterDesign.image}
                alt={project.characterDesign.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="md:col-span-6 space-y-4">
              <h3 className="text-2xl font-serif-title font-bold text-[#f4efe6]">
                {project.characterDesign.title}
              </h3>
              <p className="text-sm text-[#a89f91] leading-relaxed">
                {project.characterDesign.description}
              </p>
              <div className="space-y-2 pt-2">
                {project.characterDesign.highlights.map((hl) => (
                  <div key={hl} className="flex items-center gap-2 text-xs text-[#f4efe6]">
                    <CheckCircle2 className="w-4 h-4 text-[#ff6b35]" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. STORYBOARD */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#ff6b35] font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>03 — STORYBOARD BEATS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {project.storyboard.panels.map((panel, idx) => (
              <div key={idx} className="rounded-xl overflow-hidden bg-[#141210] border border-[#f4efe6]/08">
                <div className="aspect-video w-full bg-[#0a0908]">
                  <img src={panel.image} alt={panel.frame} className="w-full h-full object-contain" />
                </div>
                <div className="p-3">
                  <div className="text-xs font-mono font-bold text-[#e5a93b]">{panel.frame}</div>
                  <div className="text-[11px] text-[#a89f91] mt-1 line-clamp-2">{panel.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. PROCESS TABS */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#ff6b35] font-semibold">
            <Layers className="w-4 h-4" />
            <span>04 — ANIMATION PIPELINE (SKETCH → FINAL)</span>
          </div>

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
                    : 'bg-[#141210] text-[#a89f91] hover:text-[#f4efe6] border border-[#f4efe6]/08'
                }`}
              >
                {step.phase}: {step.title}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#141210] border border-[#f4efe6]/08 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 aspect-video rounded-2xl overflow-hidden border border-[#f4efe6]/10 bg-[#0a0908]">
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
              <h4 className="text-2xl font-serif-title font-bold text-[#f4efe6]">
                {project.processSteps[activeProcessTab]?.title}
              </h4>
              <p className="text-sm text-[#a89f91] leading-relaxed">
                {project.processSteps[activeProcessTab]?.description}
              </p>
            </div>
          </div>
        </div>

        {/* 5. CRAFT & TECHNIQUES */}
        <div className="p-8 rounded-3xl bg-[#121110] border border-[#f4efe6]/08 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-[#a89f91] block">
            ANIMATION TECHNIQUES & CRAFTS
          </span>
          <div className="flex flex-wrap gap-2">
            {project.techniques.map((t) => (
              <span key={t} className="px-4 py-1.5 rounded-full bg-[#1e1b18] text-xs text-[#f4efe6]">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Next Project Footer Bar */}
        <div className="pt-12 border-t border-[#f4efe6]/10 flex items-center justify-between">
          <Link
            to="/work"
            className="text-xs font-mono text-[#a89f91] hover:text-[#ff6b35]"
          >
            ← Back to All Projects
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#ff6b35] to-[#e85d04] text-[#0a0908] font-bold text-xs tracking-wider uppercase"
          >
            <span>Commission Similar Story</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
};
