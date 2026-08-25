import React, { useState } from 'react';
import { Play, ArrowUpRight, Video } from 'lucide-react';
import { YOUTUBE_VIDEOS, PERSONAL_INFO } from '../data/portfolioData';
import { YoutubeIcon } from './SocialIcons';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

export const YoutubeSection: React.FC = () => {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const activeVideo = YOUTUBE_VIDEOS[featuredIndex];

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0908] border-t border-[#f4efe6]/06 overflow-hidden">
      {/* Ambient Red/Orange YouTube Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[350px] bg-[#dc2626]/08 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10 mb-4">
              <YoutubeIcon className="w-3.5 h-3.5 text-[#ff0000]" />
              <span className="text-[10px] font-mono text-[#f4efe6] font-bold">05 / YOUTUBE CREATOR</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
              ANIMATING. <span className="text-gradient-saffron">LEARNING.</span> SHARING.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a89f91] max-w-2xl font-sans">
              My journey isn't only about creating animation — it's also about sharing the process, experiments and lessons behind every frame with aspiring 2D animators.
            </p>
          </div>

          <a
            href={PERSONAL_INFO.youtube}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            onMouseEnter={() => {
              soundManager.playHover();
              setCursorLabel('YOUTUBE', 'hover');
            }}
            onMouseLeave={resetCursor}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ff0000] hover:bg-[#cc0000] text-white font-bold text-xs tracking-wider uppercase shadow-xl shadow-[#ff0000]/25 transition-all font-sans"
          >
            <YoutubeIcon className="w-4 h-4" />
            <span>WATCH ON YOUTUBE</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Video Hub Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Large YouTube Player Card */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-video w-full rounded-3xl overflow-hidden bg-[#121110] border border-[#f4efe6]/10 shadow-2xl group">
              <img
                src={activeVideo.thumbnail}
                alt={activeVideo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-85 group-hover:brightness-95"
              />

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-black/40" />

              {/* Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#ff0000] text-white text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-lg">
                  <YoutubeIcon className="w-3.5 h-3.5" /> {activeVideo.badge || 'TUTORIAL'}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#0a0908]/80 text-[#a89f91] text-[11px] font-mono backdrop-blur-md">
                  {activeVideo.duration}
                </span>
              </div>

              {/* Center Play Button */}
              <a
                href={PERSONAL_INFO.youtube}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="absolute inset-0 flex items-center justify-center cursor-pointer"
              >
                <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-[#ff0000] hover:bg-[#f4efe6] text-white hover:text-[#0a0908] flex items-center justify-center shadow-2xl shadow-black/80 group-hover:scale-110 transition-all duration-300">
                  <Play className="w-7 sm:w-8 h-7 sm:h-8 fill-current ml-1" />
                </div>
              </a>

              {/* Bottom details on player */}
              <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                <h3 className="text-lg sm:text-2xl font-serif-title font-bold text-[#f4efe6]">
                  {activeVideo.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#a89f91] mt-1 line-clamp-1">
                  {activeVideo.description}
                </p>
              </div>
            </div>
          </div>

          {/* Right Playlist Selector */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-[#a89f91] font-bold">
              FEATURED LESSONS & BREAKDOWNS
            </span>

            <div className="space-y-3">
              {YOUTUBE_VIDEOS.map((video, idx) => {
                const isSelected = featuredIndex === idx;
                return (
                  <button
                    key={video.id}
                    onClick={() => {
                      soundManager.playClick();
                      setFeaturedIndex(idx);
                    }}
                    onMouseEnter={() => soundManager.playHover()}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-4 ${
                      isSelected
                        ? 'bg-[#181614] border-[#ff6b35]/50 shadow-lg'
                        : 'bg-[#121110] border-[#f4efe6]/06 hover:border-[#f4efe6]/15 hover:bg-[#141210]'
                    }`}
                  >
                    <div className="w-20 aspect-video rounded-lg overflow-hidden bg-black flex-shrink-0 relative">
                      <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 text-white fill-current" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#a89f91] mb-1">
                        <span className="text-[#ff6b35]">{video.category}</span>
                        <span>{video.duration}</span>
                      </div>
                      <h4 className="text-xs font-bold text-[#f4efe6] line-clamp-2 leading-snug">
                        {video.title}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Channel info card */}
            <div className="p-4 rounded-2xl bg-[#141210] border border-[#f4efe6]/08 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#ff0000]/15 flex items-center justify-center text-[#ff0000]">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#f4efe6]">Toon Acharya Channel</div>
                  <div className="text-[11px] text-[#a89f91]">2D Animation & Breakdowns</div>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#ff6b35] hover:text-[#e5a93b] flex items-center gap-1"
              >
                Visit <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
