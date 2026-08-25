import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ArrowUpRight } from 'lucide-react';
import { CHARACTERS_GALLERY } from '../data/portfolioData';
import type { CharacterItem } from '../data/portfolioData';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

export const CharacterGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [inspectedCharacter, setInspectedCharacter] = useState<CharacterItem | null>(null);

  const categories = ['All', 'Mythological', 'Traditional', 'Folk', 'Female', 'Experimental'];

  const filteredCharacters = activeCategory === 'All'
    ? CHARACTERS_GALLERY
    : CHARACTERS_GALLERY.filter((char) => char.category === activeCategory);

  return (
    <section id="character-gallery" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0c0b0a] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-10 right-1/3 w-[550px] h-[350px] bg-[#e5a93b]/08 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10 mb-4">
              <span className="text-[10px] font-mono text-[#ff6b35] font-bold">04 / CAST & FIGURES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
              THE <span className="text-gradient-saffron">CHARACTERS</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a89f91] max-w-xl font-sans">
              An artistic roster of Indian-inspired 2D animated characters — exploring rich silhouettes, dynamic turnarounds, and distinct emotional soul.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundManager.playClick();
                  setActiveCategory(cat);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all font-sans ${
                  activeCategory === cat
                    ? 'bg-[#ff6b35] text-[#0a0908] font-bold shadow-lg shadow-[#ff6b35]/25'
                    : 'bg-[#181614] text-[#a89f91] hover:text-[#f4efe6] border border-[#f4efe6]/08'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Irregular Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCharacters.map((char, index) => {
            // Asymmetric heights for editorial rhythm
            const isTall = index % 3 === 0;

            return (
              <motion.div
                key={char.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                onClick={() => {
                  soundManager.playClick();
                  setInspectedCharacter(char);
                }}
                onMouseEnter={() => {
                  soundManager.playHover();
                  setCursorLabel('CHARACTER STUDY', 'hover');
                }}
                onMouseLeave={resetCursor}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer bg-[#141210] border border-[#f4efe6]/08 hover:border-[#ff6b35]/40 transition-all duration-500 shadow-xl ${
                  isTall ? 'md:row-span-2' : ''
                }`}
              >
                {/* Character Image with slight motion */}
                <div className="relative w-full h-full min-h-[360px] sm:min-h-[420px] overflow-hidden bg-[#0a0908]">
                  <img
                    src={char.image}
                    alt={char.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 group-hover:-translate-y-2 transition-transform duration-700 brightness-85 group-hover:brightness-100"
                  />

                  {/* Gradient vignettes */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-[#0a0908]/40 to-transparent" />
                </div>

                {/* Top Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider backdrop-blur-md border"
                    style={{
                      backgroundColor: `${char.accentColor}20`,
                      borderColor: `${char.accentColor}40`,
                      color: char.accentColor
                    }}
                  >
                    {char.category}
                  </span>
                </div>

                {/* Hover Reveal: "CHARACTER STUDY" pill */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="px-3 py-1 rounded-full bg-[#ff6b35] text-[#0a0908] text-[10px] font-bold tracking-widest font-sans uppercase flex items-center gap-1 shadow-lg">
                    <Sparkles className="w-3 h-3" />
                    <span>CHARACTER STUDY</span>
                  </div>
                </div>

                {/* Bottom Details Card */}
                <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end">
                  <span className="text-xs text-[#e5a93b] font-medium font-sans">
                    {char.archetype}
                  </span>
                  <h3 className="text-2xl font-serif-title font-bold text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors mt-0.5">
                    {char.name}
                  </h3>
                  <p className="text-xs text-[#a89f91] mt-2 line-clamp-2 leading-relaxed">
                    {char.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#f4efe6]/08 flex items-center justify-between text-[11px] font-mono text-[#a89f91]">
                    <span>{char.specs.rigBones}</span>
                    <span className="text-[#ff6b35] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      INSPECT <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Character Inspection Modal */}
      <AnimatePresence>
        {inspectedCharacter && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                soundManager.playClick();
                setInspectedCharacter(null);
              }}
              className="absolute inset-0 bg-[#0a0908]/90 backdrop-blur-xl cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl bg-[#141210] border border-[#f4efe6]/12 rounded-3xl overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12"
            >
              {/* Left Image View */}
              <div className="md:col-span-6 relative aspect-square md:aspect-auto min-h-[300px] overflow-hidden bg-[#0a0908]">
                <img
                  src={inspectedCharacter.image}
                  alt={inspectedCharacter.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent md:hidden" />
              </div>

              {/* Right Bio & Rigging Specs */}
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${inspectedCharacter.accentColor}20`,
                        color: inspectedCharacter.accentColor
                      }}
                    >
                      {inspectedCharacter.category} ARCHETYPE
                    </span>

                    <button
                      onClick={() => {
                        soundManager.playClick();
                        setInspectedCharacter(null);
                      }}
                      className="p-1.5 rounded-full bg-[#1e1b18] hover:bg-[#ff6b35] text-[#f4efe6] transition-colors"
                      aria-label="Close modal"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#f4efe6] mt-3">
                    {inspectedCharacter.name}
                  </h3>
                  <p className="text-xs text-[#e5a93b] font-medium font-sans">
                    {inspectedCharacter.archetype}
                  </p>

                  <p className="text-xs sm:text-sm text-[#a89f91] mt-4 leading-relaxed">
                    {inspectedCharacter.description}
                  </p>

                  <div className="mt-4 p-4 rounded-xl bg-[#1e1b18] border border-[#f4efe6]/06">
                    <div className="text-xs font-mono text-[#ff6b35] uppercase font-bold mb-1">
                      FOLKLORE & STORY ROOTS
                    </div>
                    <p className="text-xs text-[#f4efe6] italic">
                      "{inspectedCharacter.lore}"
                    </p>
                  </div>
                </div>

                {/* Specs Box */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#f4efe6]/08 text-center">
                  <div className="p-2 rounded-lg bg-[#0c0b0a]">
                    <div className="text-[10px] font-mono text-[#a89f91]">RIG NODES</div>
                    <div className="text-xs font-bold text-[#f4efe6] mt-0.5">{inspectedCharacter.specs.rigBones}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-[#0c0b0a]">
                    <div className="text-[10px] font-mono text-[#a89f91]">KEY POSES</div>
                    <div className="text-xs font-bold text-[#f4efe6] mt-0.5">{inspectedCharacter.specs.keyPoses}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-[#0c0b0a]">
                    <div className="text-[10px] font-mono text-[#a89f91]">VIEWPORT</div>
                    <div className="text-xs font-bold text-[#f4efe6] mt-0.5">{inspectedCharacter.specs.turnaround}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
