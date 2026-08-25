import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

interface SelectedStoriesProps {
  onSelectProject?: (project: Project) => void;
}

export const SelectedStories: React.FC<SelectedStoriesProps> = ({ onSelectProject }) => {
  return (
    <section id="selected-stories" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0c0b0a] overflow-hidden">
      {/* Subtle Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#ff6b35]/08 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#e5a93b]/08 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10 mb-4">
              <span className="text-[10px] font-mono text-[#ff6b35] font-bold">02 / STORIES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
              SELECTED <span className="text-gradient-saffron">STORIES</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a89f91] max-w-xl">
              An editorial showcase of 2D animated projects — where Indian folklore meets modern character design, rigging, and frame timing.
            </p>
          </div>

          <Link
            to="/work"
            onClick={() => soundManager.playClick()}
            onMouseEnter={() => {
              soundManager.playHover();
              setCursorLabel('ARCHIVE', 'hover');
            }}
            onMouseLeave={resetCursor}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#f4efe6]/12 bg-[#141210] hover:bg-[#1f1c19] text-xs font-semibold tracking-wider text-[#f4efe6] hover:border-[#ff6b35] transition-all font-sans"
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowUpRight className="w-4 h-4 text-[#ff6b35]" />
          </Link>
        </div>

        {/* Editorial Project List */}
        <div className="space-y-16 sm:space-y-24">
          {FEATURED_PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-8 lg:p-10 rounded-3xl bg-[#141210]/90 border border-[#f4efe6]/08 hover:border-[#ff6b35]/30 transition-all shadow-xl group"
              >
                {/* Visual Artwork Column */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div
                    onClick={() => {
                      soundManager.playClick();
                      if (onSelectProject) onSelectProject(project);
                    }}
                    onMouseEnter={() => {
                      soundManager.playHover();
                      setCursorLabel('VIEW STORY', 'project');
                    }}
                    onMouseLeave={resetCursor}
                    className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden cursor-pointer border border-[#f4efe6]/10 shadow-2xl bg-[#0a0908]"
                  >
                    <img
                      src={project.posterImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-85 group-hover:brightness-100"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-transparent opacity-80" />

                    {/* Top Metadata Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="px-3 py-1 rounded-full bg-[#0a0908]/80 backdrop-blur-md border border-[#f4efe6]/10 text-[11px] font-mono text-[#ff6b35]">
                        PROJECT {project.number}
                      </span>

                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#0a0908]/80 backdrop-blur-md border border-[#f4efe6]/10 text-[11px] font-mono text-[#e5a93b]">
                          {project.fps}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#0a0908]/80 backdrop-blur-md border border-[#f4efe6]/10 text-[11px] font-mono text-[#f4efe6]">
                          {project.year}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Quick Trigger */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="text-xs font-mono text-[#a89f91] flex items-center gap-1.5 bg-[#0a0908]/70 px-3 py-1 rounded-lg backdrop-blur-sm">
                        <Layers className="w-3.5 h-3.5 text-[#ff6b35]" /> 4 Pipeline Phases
                      </span>

                      <div className="w-10 h-10 rounded-full bg-[#ff6b35] text-[#0a0908] flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-[#ff6b35]/40">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center space-y-5 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b35]" />
                    <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#ff6b35] font-sans">
                      {project.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-4xl font-serif-title font-bold text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#e5a93b] font-medium tracking-wide mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#a89f91] leading-relaxed font-sans">
                    {project.shortDescription}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#1e1b18] border border-[#f4efe6]/06 text-[11px] text-[#f4efe6]/80 font-sans"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Link / CTA */}
                  <div className="pt-4 flex items-center gap-4">
                    <Link
                      to={`/work/${project.id}`}
                      onClick={() => soundManager.playClick()}
                      onMouseEnter={() => {
                        soundManager.playHover();
                        setCursorLabel('CASE STUDY', 'hover');
                      }}
                      onMouseLeave={resetCursor}
                      className="inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase text-[#f4efe6] hover:text-[#ff6b35] transition-colors group/link"
                    >
                      <span>VIEW PROJECT</span>
                      <ArrowUpRight className="w-4 h-4 text-[#ff6b35] group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                    </Link>

                    <button
                      onClick={() => {
                        soundManager.playClick();
                        if (onSelectProject) onSelectProject(project);
                      }}
                      className="text-xs text-[#a89f91] hover:text-[#e5a93b] underline underline-offset-4"
                    >
                      Quick Overview
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
