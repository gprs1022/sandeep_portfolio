import React from 'react';
import { Send, Users, Sparkles, BookOpen, MessageSquare, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

export const EducatorSection: React.FC = () => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#0c0b0a] overflow-hidden">
      {/* Background Teal/Saffron glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#0284c7]/08 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto">
        <div className="relative p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-[#181614] via-[#141210] to-[#0f0e0d] border border-[#f4efe6]/10 shadow-2xl overflow-hidden">
          
          {/* Decorative Telegram watermark shape */}
          <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
            <Send className="w-80 h-80 text-[#0284c7]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0284c7]/15 border border-[#0284c7]/30">
                <Users className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span className="text-[10px] font-mono text-[#38bdf8] font-bold uppercase tracking-wider">
                  COMMUNITY & EDUCATION
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
                LEARNING IN <span className="text-gradient-saffron">PUBLIC</span>
              </h2>

              <p className="text-sm sm:text-base text-[#a89f91] max-w-2xl font-sans leading-relaxed">
                From animation experiments to behind-the-scenes workflows, I share what I learn along the way with fellow creators, indie storytellers, and aspiring animators.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-[#0a0908]/60 border border-[#f4efe6]/06">
                  <div className="text-xs font-bold text-[#f4efe6] flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#ff6b35]" /> BTS Breakdowns
                  </div>
                  <p className="text-[11px] text-[#a89f91]">Real scene files, X-sheets & rigging notes.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0a0908]/60 border border-[#f4efe6]/06">
                  <div className="text-xs font-bold text-[#f4efe6] flex items-center gap-1.5 mb-1">
                    <MessageSquare className="w-3.5 h-3.5 text-[#38bdf8]" /> Open Feedback
                  </div>
                  <p className="text-[11px] text-[#a89f91]">Peer reviews and frame-by-frame critique.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0a0908]/60 border border-[#f4efe6]/06">
                  <div className="text-xs font-bold text-[#f4efe6] flex items-center gap-1.5 mb-1">
                    <BookOpen className="w-3.5 h-3.5 text-[#e5a93b]" /> Resource Shares
                  </div>
                  <p className="text-[11px] text-[#a89f91]">Rig templates, brush presets & audio clips.</p>
                </div>
              </div>
            </div>

            {/* Right Action CTA Card */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-center justify-center">
              <div className="w-full p-6 rounded-2xl bg-[#0a0908]/80 border border-[#f4efe6]/08 backdrop-blur-md text-center space-y-4 shadow-xl">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0284c7]/20 border border-[#0284c7]/40 flex items-center justify-center text-[#38bdf8]">
                  <Send className="w-7 h-7 -translate-x-0.5 translate-y-0.5" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#f4efe6]">Toon Acharya Guild</h3>
                  <p className="text-xs text-[#a89f91] mt-0.5">Telegram Creator Community</p>
                </div>

                <a
                  href={PERSONAL_INFO.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  onMouseEnter={() => {
                    soundManager.playHover();
                    setCursorLabel('TELEGRAM', 'hover');
                  }}
                  onMouseLeave={resetCursor}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] hover:from-[#0369a1] hover:to-[#0284c7] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#0284c7]/25 transition-all font-sans"
                >
                  <span>JOIN THE COMMUNITY</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <span className="text-[10px] text-[#a89f91] font-mono block">
                  Free community for 2D animators & creators
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
