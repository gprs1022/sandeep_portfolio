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
              <span className="text-[10px] font-mono text-[#ff6b35] font-bold">01 / FEATURED SHOWCASE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
              SELECTED <span className="text-gradient-saffron">WORK</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a89f91] max-w-xl">
              Featuring flagship 2D animated Hindi films across <strong className="text-[#f4efe6]">@ScaryCrow-v8v</strong> (456K+ views on Chalawa) and <strong className="text-[#f4efe6]">@ToonAcharya</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-[#a89f91]">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#f4efe6]/08">
              <Film className="w-3.5 h-3.5 text-[#ff6b35]" />
              <span>ANIMATE CC • 24 FPS</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#f4efe6]/08">
              <Disc className="w-3.5 h-3.5 text-[#e5a93b] animate-spin" />
              <span>HINDI LIP-SYNC</span>
            </div>
          </div>
        </div>

        {/* Exact 16:9 Cinema Showcase Card (Zero Thumbnail Cropping) */}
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
            setCursorLabel('PLAY FILM', 'reel');
          }}
          onMouseLeave={resetCursor}
          className="group max-w-5xl mx-auto rounded-3xl overflow-hidden cursor-pointer border border-[#f4efe6]/12 shadow-2xl bg-[#121110]"
        >
          {/* 16:9 Full Thumbnail Viewport */}
          <div className="relative aspect-video w-full bg-[#0a0908] overflow-hidden">
            <img
              src="/images/projects/scary-kaala-chakra.png"
              alt="Scary Crow & Toon Acharya 2D Animation Showreel"
              className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-700 brightness-90 group-hover:brightness-100"
            />

            {/* Subtle top status pill */}
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0a0908]/85 border border-[#f4efe6]/15 rounded-full px-3 py-1.5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              <span className="text-[11px] font-mono text-[#f4efe6]">SCARY CROW • 456K+ VIEWS</span>
            </div>

            {/* Center Play Button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <motion.div
                whileHover={{ scale: 1.15 }}
                className="w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-[#ff6b35] text-[#0a0908] flex items-center justify-center shadow-2xl shadow-[#ff6b35]/60 group-hover:bg-[#f4efe6] transition-all duration-300 relative"
              >
                <div className="absolute inset-0 rounded-full border-2 border-[#ff6b35] animate-ping opacity-50" />
                <Play className="w-8 sm:w-10 h-8 sm:h-10 fill-current ml-1" />
              </motion.div>
            </div>
          </div>

          {/* Clean Info Bar Below Thumbnail (never covers artwork!) */}
          <div className="p-5 sm:p-6 bg-[#141210] border-t border-[#f4efe6]/08 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#e5a93b] font-mono font-bold">
                FEATURED FILM • 34:07 FULL EPISODE
              </span>
              <h3 className="text-lg sm:text-2xl font-serif-title font-bold text-[#f4efe6] mt-1">
                छलावा (Chalawa) — Hindi 2D Horror Story • @ScaryCrow-v8v
              </h3>
            </div>

            <div className="inline-flex items-center gap-2 bg-[#0a0908] border border-[#f4efe6]/12 rounded-full px-4 py-2 text-xs text-[#f4efe6] group-hover:border-[#ff6b35] transition-colors self-start sm:self-auto flex-shrink-0">
              <span>WATCH EMBEDDED</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#ff6b35]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
