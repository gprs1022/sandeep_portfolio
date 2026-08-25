import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_POSTS, PERSONAL_INFO } from '../data/portfolioData';
import { InstagramIcon } from './SocialIcons';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

export const InstagramFeed: React.FC = () => {
  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0c0b0a] border-t border-[#f4efe6]/06 overflow-hidden">
      {/* Subtle Purple/Saffron Ambient Glow */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[350px] bg-[#c026d3]/06 blur-[170px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10 mb-4">
              <InstagramIcon className="w-3.5 h-3.5 text-[#ff6b35]" />
              <span className="text-[10px] font-mono text-[#ff6b35] font-bold">07 / ARTIST SKETCHBOOK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
              FOLLOW THE <span className="text-gradient-saffron">JOURNEY</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a89f91] max-w-xl font-sans">
              Daily frame studies, rough animation line tests, rigging experiments and Indian folklore art straight from the sketchbook.
            </p>
          </div>

          <a
            href={PERSONAL_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            onMouseEnter={() => {
              soundManager.playHover();
              setCursorLabel('@TOONACHARYA', 'hover');
            }}
            onMouseLeave={resetCursor}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#ff6b35] to-[#d946ef] text-[#0a0908] font-bold text-xs tracking-wider uppercase shadow-lg shadow-[#ff6b35]/25 hover:shadow-[#ff6b35]/40 transition-all font-sans"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>FOLLOW @TOONACHARYA</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Sketchbook Art Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <motion.a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => soundManager.playClick()}
              onMouseEnter={() => {
                soundManager.playHover();
                setCursorLabel('INSTAGRAM', 'hover');
              }}
              onMouseLeave={resetCursor}
              className="group relative rounded-2xl overflow-hidden bg-[#141210] border border-[#f4efe6]/08 hover:border-[#ff6b35]/40 transition-all duration-300 shadow-xl flex flex-col"
            >
              {/* Image with subtle paper/sketchbook texture border */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#0a0908]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90 group-hover:brightness-100"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent opacity-70" />

                {/* Category tag */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#0a0908]/80 text-[10px] font-mono text-[#ff6b35] border border-[#f4efe6]/10 backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>

                {/* Hover icon overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 backdrop-blur-[2px] transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-[#ff6b35] text-[#0a0908] flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Caption details */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h4 className="text-sm font-bold text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors line-clamp-1">
                    {post.title}
                  </h4>
                  <p className="text-xs text-[#a89f91] line-clamp-2 mt-1 leading-relaxed">
                    {post.caption}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#f4efe6]/06 flex items-center justify-between text-[10px] font-mono text-[#a89f91]">
                  <span>{post.date}</span>
                  <span className="text-[#e5a93b] flex items-center gap-1">
                    @toonacharya <InstagramIcon className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};
