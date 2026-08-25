import React from 'react';
import { motion } from 'framer-motion';
import { Play, Film, Disc, ArrowUpRight } from 'lucide-react';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

interface ShowreelSectionProps {
  onOpenShowreel: () => void;
}

export const ShowreelSection: React.FC<ShowreelSectionProps> = ({ onOpenShowreel }) => {
  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0908] overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[350px] bg-[#ff6b35]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10 mb-4">
              <span className="text-[10px] font-mono text-[#ff6b35] font-bold">01 / SHOWREEL</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
              SELECTED <span className="text-gradient-saffron">WORK</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a89f91] max-w-xl">
              A collection of characters, stories and frames from my animation journey — celebrating traditional craft and digital agility.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-[#a89f91]">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#f4efe6]/08">
              <Film className="w-3.5 h-3.5 text-[#ff6b35]" />
              <span>4K MASTER • 24 FPS</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#f4efe6]/08">
              <Disc className="w-3.5 h-3.5 text-[#e5a93b] animate-spin" />
              <span>AUDIO SYNC</span>
            </div>
          </div>
        </div>

        {/* Big Cinematic Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          onClick={() => {
            soundManager.playClick();
            onOpenShowreel();
          }}
          onMouseEnter={() => {
            soundManager.playHover();
            setCursorLabel('PLAY REEL', 'reel');
          }}
          onMouseLeave={resetCursor}
          className="group relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-3xl overflow-hidden cursor-pointer border border-[#f4efe6]/12 shadow-2xl bg-[#121110]"
        >
          {/* Poster Image with Zoom on Hover */}
          <img
            src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1600&auto=format&fit=crop"
            alt="2D Animation Showreel Sandeep Singh"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-90"
          />

          {/* Vignette Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />

          {/* Center Pulsing Play Button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.div
              whileHover={{ scale: 1.15 }}
              className="w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-[#ff6b35] text-[#0a0908] flex items-center justify-center shadow-2xl shadow-[#ff6b35]/60 group-hover:bg-[#f4efe6] transition-all duration-300 relative"
            >
              <div className="absolute inset-0 rounded-full border-2 border-[#ff6b35] animate-ping opacity-50" />
              <Play className="w-8 sm:w-10 h-8 sm:h-10 fill-current ml-1" />
            </motion.div>
            
            <span className="mt-4 text-xs sm:text-sm font-bold tracking-[0.25em] uppercase text-[#f4efe6] font-sans group-hover:text-[#ff6b35] transition-colors bg-[#0a0908]/70 px-4 py-1.5 rounded-full border border-[#f4efe6]/10 backdrop-blur-md">
              WATCH REEL
            </span>
          </div>

          {/* Bottom Card HUD info */}
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between pointer-events-none">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#e5a93b] font-mono font-bold">
                SHOWREEL 2026 EDITION
              </span>
              <h3 className="text-lg sm:text-2xl font-serif-title font-bold text-[#f4efe6] mt-1">
                2D Character Animation, Rigging & Indian Folklore
              </h3>
            </div>

            <div className="hidden sm:flex items-center gap-2 bg-[#0a0908]/80 border border-[#f4efe6]/10 rounded-full px-4 py-2 backdrop-blur-md text-xs text-[#f4efe6]">
              <span>CLICK TO EXPAND</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#ff6b35]" />
            </div>
          </div>

          {/* Top Left Status Badge */}
          <div className="absolute top-6 left-6 flex items-center gap-2 bg-[#0a0908]/80 border border-[#f4efe6]/10 rounded-full px-3 py-1.5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-[11px] font-mono text-[#f4efe6]">24 FRAMES / SEC</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
