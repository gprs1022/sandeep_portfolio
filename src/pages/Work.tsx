import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from '../components/CustomCursor';
import { ProjectDetailModal } from '../components/ProjectDetailModal';

export const Work: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Character Animation', 'Animation Process', 'Indian Storytelling', 'Experimental Animation'];

  const filtered = selectedCategory === 'All'
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-[#0a0908]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10">
            <span className="text-[10px] font-mono text-[#ff6b35] font-bold uppercase">
              PORTFOLIO ARCHIVE
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
            SELECTED <span className="text-gradient-saffron">WORK</span>
          </h1>

          <p className="text-base sm:text-lg text-[#a89f91] max-w-2xl font-sans">
            A comprehensive archive of 2D animated projects, character studies, rigging breakdowns, and cultural storytelling experiments.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundManager.playClick();
                  setSelectedCategory(cat);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all font-sans ${
                  selectedCategory === cat
                    ? 'bg-[#ff6b35] text-[#0a0908] font-bold shadow-lg shadow-[#ff6b35]/25'
                    : 'bg-[#181614] text-[#a89f91] hover:text-[#f4efe6] border border-[#f4efe6]/08'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-3xl bg-[#141210] border border-[#f4efe6]/08 hover:border-[#ff6b35]/40 transition-all shadow-xl group flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => {
                    soundManager.playClick();
                    setActiveModalProject(project);
                  }}
                  onMouseEnter={() => {
                    soundManager.playHover();
                    setCursorLabel('VIEW STORY', 'project');
                  }}
                  onMouseLeave={resetCursor}
                  className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer bg-[#0a0908] border border-[#f4efe6]/10 mb-6"
                >
                  <img
                    src={project.posterImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-85 group-hover:brightness-100"
                  />
                  <div className="absolute top-3 left-3 bg-[#0a0908]/80 px-2.5 py-1 rounded-full text-[10px] font-mono text-[#ff6b35] border border-[#f4efe6]/10 backdrop-blur-md">
                    PROJECT {project.number}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#0a0908]/80 px-2.5 py-1 rounded-full text-[10px] font-mono text-[#e5a93b] border border-[#f4efe6]/10 backdrop-blur-md">
                    {project.fps}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#ff6b35] font-sans">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-serif-title font-bold text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#e5a93b] font-medium font-sans">
                    {project.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#a89f91] mt-2 line-clamp-3 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#f4efe6]/08 flex items-center justify-between">
                <Link
                  to={`/work/${project.id}`}
                  onClick={() => soundManager.playClick()}
                  className="text-xs font-bold text-[#f4efe6] hover:text-[#ff6b35] flex items-center gap-1 uppercase tracking-wider transition-colors"
                >
                  <span>FULL CASE STUDY</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveModalProject(project);
                  }}
                  className="text-xs text-[#a89f91] hover:text-[#e5a93b]"
                >
                  Quick View
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </div>
  );
};
