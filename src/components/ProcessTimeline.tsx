import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity } from 'lucide-react';
import { PROCESS_STAGES } from '../data/portfolioData';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

export const ProcessTimeline: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [comparisonMode, setComparisonMode] = useState<'rough' | 'final'>('final');

  const currentStage = PROCESS_STAGES[activeStageIndex];

  return (
    <section id="process-section" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0908] border-t border-[#f4efe6]/06 overflow-hidden">
      {/* Background Studio Grid & Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025] bg-[linear-gradient(to_right,#f4efe6_1px,transparent_1px),linear-gradient(to_bottom,#f4efe6_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[350px] bg-[#ff6b35]/08 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10 mb-4">
            <span className="text-[10px] font-mono text-[#ff6b35] font-bold">03 / STUDIO PIPELINE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
            FROM ROUGH SKETCH TO{' '}
            <span className="text-gradient-saffron block sm:inline">FINAL FRAME</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#a89f91] max-w-2xl mx-auto font-sans leading-relaxed">
            Step inside the 2D studio. Explore every phase of production — where loose pencil thumbnails evolve into rigged, textured, and composited Indian cinematic animation.
          </p>
        </div>

        {/* 6-Step Interactive Timeline Scrubber */}
        <div className="mb-12">
          {/* Desktop Timeline Bar */}
          <div className="hidden lg:grid grid-cols-6 gap-3 bg-[#121110] p-2.5 rounded-2xl border border-[#f4efe6]/08">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = activeStageIndex === idx;
              return (
                <button
                  key={stage.step}
                  onClick={() => {
                    soundManager.playClick();
                    setActiveStageIndex(idx);
                  }}
                  onMouseEnter={() => {
                    soundManager.playHover();
                    setCursorLabel(`PHASE 0${idx + 1}`, 'hover');
                  }}
                  onMouseLeave={resetCursor}
                  className={`relative flex flex-col items-start p-4 rounded-xl text-left transition-all ${
                    isActive
                      ? 'bg-[#1e1b18] border border-[#ff6b35]/40 shadow-lg'
                      : 'hover:bg-[#181614] text-[#a89f91] hover:text-[#f4efe6]'
                  }`}
                >
                  {/* Active highlight pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeProcessPill"
                      className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#ff6b35]"
                    />
                  )}

                  <span className={`text-[11px] font-mono font-bold ${isActive ? 'text-[#ff6b35]' : 'text-[#a89f91]'}`}>
                    {stage.step} — PHASE
                  </span>

                  <span className="text-base font-serif-title font-bold text-[#f4efe6] mt-1">
                    {stage.title}
                  </span>

                  <span className="text-[11px] text-[#a89f91] mt-0.5 line-clamp-1">
                    {stage.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Horizontal Scrolling Tabs */}
          <div className="flex lg:hidden overflow-x-auto pb-3 gap-2.5 scrollbar-none">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = activeStageIndex === idx;
              return (
                <button
                  key={stage.step}
                  onClick={() => {
                    soundManager.playClick();
                    setActiveStageIndex(idx);
                  }}
                  className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-xs font-mono transition-all ${
                    isActive
                      ? 'bg-[#ff6b35] text-[#0a0908] font-bold border-[#ff6b35]'
                      : 'bg-[#141210] text-[#a89f91] border-[#f4efe6]/08'
                  }`}
                >
                  {stage.step} — {stage.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Studio Showcase View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStage.step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 rounded-3xl bg-[#121110] border border-[#f4efe6]/10 shadow-2xl"
          >
            {/* Left Column: Stage Explanation & Highlights */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#ff6b35]/20 text-[#ff6b35] font-mono text-xs font-bold border border-[#ff6b35]/30">
                  STEP {currentStage.step} OF 06
                </span>
                <span className="text-xs uppercase tracking-wider text-[#e5a93b] font-mono">
                  {currentStage.subtitle}
                </span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#f4efe6]">
                  {currentStage.title}
                </h3>
                <p className="text-sm font-medium text-[#e5a93b] mt-1 italic font-serif">
                  "{currentStage.tagline}"
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#a89f91] leading-relaxed font-sans">
                {currentStage.description}
              </p>

              {/* Breakdown checklist */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-mono uppercase tracking-wider text-[#f4efe6] font-bold flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-[#ff6b35]" /> Key Studio Actions
                </div>
                {currentStage.breakdown.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#f4efe6]">
                    <div className="w-4 h-4 rounded-full bg-[#1e1b18] border border-[#ff6b35]/40 text-[#ff6b35] flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px]">
                      ✓
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Quick Jump Buttons */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  disabled={activeStageIndex === 0}
                  onClick={() => {
                    soundManager.playClick();
                    setActiveStageIndex((prev) => Math.max(0, prev - 1));
                  }}
                  className="px-4 py-2 rounded-xl bg-[#1e1b18] hover:bg-[#282420] text-xs font-mono text-[#a89f91] hover:text-[#f4efe6] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  ← Previous Phase
                </button>
                <button
                  disabled={activeStageIndex === PROCESS_STAGES.length - 1}
                  onClick={() => {
                    soundManager.playClick();
                    setActiveStageIndex((prev) => Math.min(PROCESS_STAGES.length - 1, prev + 1));
                  }}
                  className="px-4 py-2 rounded-xl bg-[#ff6b35] hover:bg-[#e85d04] text-xs font-mono font-bold text-[#0a0908] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next Phase →
                </button>
              </div>
            </div>

            {/* Right Column: Studio Interactive Demonstration Visualizer */}
            <div className="lg:col-span-7 relative">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#080706] border border-[#f4efe6]/12 shadow-2xl flex items-center justify-center p-6">
                
                {/* Visualizer Header HUD */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                  <div className="flex items-center gap-2 bg-[#0a0908]/90 border border-[#f4efe6]/10 px-3 py-1.5 rounded-lg backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                    <span className="font-mono text-[11px] text-[#f4efe6]">
                      {currentStage.interactiveLabel}
                    </span>
                  </div>

                  {/* Toggle Rough / Final button for interactive feel */}
                  <div className="flex items-center gap-1 bg-[#141210] p-1 rounded-lg border border-[#f4efe6]/08">
                    <button
                      onClick={() => setComparisonMode('rough')}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono transition-colors ${
                        comparisonMode === 'rough' ? 'bg-[#ff6b35] text-[#0a0908] font-bold' : 'text-[#a89f91]'
                      }`}
                    >
                      PENCIL / RIG
                    </button>
                    <button
                      onClick={() => setComparisonMode('final')}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono transition-colors ${
                        comparisonMode === 'final' ? 'bg-[#e5a93b] text-[#0a0908] font-bold' : 'text-[#a89f91]'
                      }`}
                    >
                      FINAL 24FPS
                    </button>
                  </div>
                </div>

                {/* Stage Specific Interactive SVG / Visual Demonstrations */}
                <div className="w-full h-full flex items-center justify-center pt-8">
                  {currentStage.visualType === 'idea' && (
                    <div className="grid grid-cols-2 gap-4 w-full h-full p-2">
                      <div className="rounded-xl overflow-hidden border border-[#f4efe6]/10 relative group">
                        <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop" alt="Moodboard" className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 left-2 text-[10px] font-mono bg-black/80 px-2 py-0.5 rounded text-[#e5a93b]">Indian Folk Reference</span>
                      </div>
                      <div className="rounded-xl overflow-hidden border border-[#f4efe6]/10 relative group">
                        <img src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop" alt="Color script" className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 left-2 text-[10px] font-mono bg-black/80 px-2 py-0.5 rounded text-[#ff6b35]">Saffron Color Script</span>
                      </div>
                    </div>
                  )}

                  {currentStage.visualType === 'sketch' && (
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                      <svg viewBox="0 0 300 200" className="w-full max-w-sm h-full">
                        <path d="M50,160 C120,180 200,80 260,30" stroke="#ff6b35" strokeWidth="3" strokeDasharray="6 4" fill="none" />
                        <text x="60" y="180" fill="#ff6b35" fontSize="10" fontFamily="monospace">Line of Action</text>
                        <circle cx="210" cy="60" r="22" stroke="#f4efe6" strokeWidth="2" fill="none" opacity="0.8" />
                        <path d="M210,82 L180,140 L130,170" stroke="#f4efe6" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
                        <path d="M180,140 L230,175" stroke="#f4efe6" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
                        <path d="M195,100 L250,90" stroke="#f4efe6" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
                      </svg>
                      <div className="absolute bottom-2 text-xs font-mono text-[#a89f91]">Thumbnail Keyframe • Weight & Arc Calibration</div>
                    </div>
                  )}

                  {currentStage.visualType === 'character' && (
                    <div className="grid grid-cols-3 gap-3 w-full h-full items-center p-2">
                      <div className="p-3 rounded-xl bg-[#141210] border border-[#f4efe6]/08 text-center flex flex-col items-center justify-center">
                        <span className="text-[11px] font-mono text-[#e5a93b] mb-1">FRONT</span>
                        <div className="w-16 h-24 border border-dashed border-[#ff6b35]/50 rounded-lg flex items-center justify-center text-xs text-[#ff6b35]">0°</div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#181614] border border-[#ff6b35]/40 text-center flex flex-col items-center justify-center shadow-lg">
                        <span className="text-[11px] font-mono text-[#ff6b35] font-bold mb-1">3/4 HERO</span>
                        <div className="w-20 h-28 border-2 border-[#ff6b35] bg-[#ff6b35]/10 rounded-lg flex items-center justify-center text-xs font-bold text-[#f4efe6]">45°</div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#141210] border border-[#f4efe6]/08 text-center flex flex-col items-center justify-center">
                        <span className="text-[11px] font-mono text-[#e5a93b] mb-1">PROFILE</span>
                        <div className="w-16 h-24 border border-dashed border-[#ff6b35]/50 rounded-lg flex items-center justify-center text-xs text-[#ff6b35]">90°</div>
                      </div>
                    </div>
                  )}

                  {currentStage.visualType === 'rig' && (
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                      <svg viewBox="0 0 300 200" className="w-full max-w-sm h-full">
                        <circle cx="150" cy="40" r="15" fill="none" stroke="#e5a93b" strokeWidth="2" />
                        <line x1="150" y1="55" x2="150" y2="105" stroke="#ff6b35" strokeWidth="3" strokeLinecap="round" />
                        <circle cx="150" cy="105" r="5" fill="#ff6b35" />
                        <line x1="150" y1="65" x2="110" y2="90" stroke="#0284c7" strokeWidth="2.5" />
                        <circle cx="110" cy="90" r="4" fill="#0284c7" />
                        <line x1="110" y1="90" x2="90" y2="120" stroke="#0284c7" strokeWidth="2.5" />
                        <circle cx="90" cy="120" r="4" fill="#0284c7" />
                        <line x1="150" y1="105" x2="130" y2="150" stroke="#10b981" strokeWidth="3" />
                        <circle cx="130" cy="150" r="4" fill="#10b981" />
                        <line x1="130" y1="150" x2="125" y2="185" stroke="#10b981" strokeWidth="3" />
                      </svg>
                      <div className="absolute bottom-2 text-xs font-mono text-[#ff6b35]">
                        IK Skeleton Hierarchy • Smart Mesh Deformers Active
                      </div>
                    </div>
                  )}

                  {currentStage.visualType === 'animate' && (
                    <div className="w-full h-full flex flex-col justify-center items-center space-y-4">
                      <div className="grid grid-cols-4 gap-3 w-full max-w-md">
                        {['A / I', 'O / U', 'E / C', 'M / B / P'].map((ph, idx) => (
                          <div key={ph} className="p-2 rounded-lg bg-[#141210] border border-[#f4efe6]/10 text-center">
                            <div className="w-10 h-6 mx-auto mb-1 rounded-full border border-[#ff6b35] flex items-center justify-center text-[10px] text-[#f4efe6]">
                              {idx === 0 ? '👄' : idx === 1 ? '😮' : idx === 2 ? '😬' : '😐'}
                            </div>
                            <span className="text-[10px] font-mono text-[#e5a93b]">{ph}</span>
                          </div>
                        ))}
                      </div>
                      <div className="text-xs font-mono text-[#a89f91]">Phonetic Viseme Mapping & Exposure Sheet Synchronizer</div>
                    </div>
                  )}

                  {currentStage.visualType === 'final' && (
                    <div className="relative w-full h-full rounded-xl overflow-hidden border border-[#f4efe6]/10">
                      <img
                        src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop"
                        alt="Final Composite"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 text-xs font-mono text-[#e5a93b]">
                        ✦ 35mm Grain • Atmospheric Volumetric Dusk Light • Master Grade
                      </div>
                    </div>
                  )}
                </div>

                {/* Corner registration crosshairs */}
                <div className="absolute top-2 left-2 font-mono text-[9px] text-[#a89f91]/40">+</div>
                <div className="absolute top-2 right-2 font-mono text-[9px] text-[#a89f91]/40">+</div>
                <div className="absolute bottom-2 left-2 font-mono text-[9px] text-[#a89f91]/40">+</div>
                <div className="absolute bottom-2 right-2 font-mono text-[9px] text-[#a89f91]/40">+</div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
