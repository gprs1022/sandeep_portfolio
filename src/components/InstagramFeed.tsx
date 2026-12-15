import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play, Film, ExternalLink } from 'lucide-react';
import { INSTAGRAM_POSTS, PERSONAL_INFO } from '../data/portfolioData';
import { InstagramIcon } from './SocialIcons';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

export const InstagramFeed: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePost = INSTAGRAM_POSTS[selectedIndex];

  return (
    <section id="instagram-section" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0c0b0a] border-t border-[#f4efe6]/06 overflow-hidden">
      {/* Subtle Purple/Saffron Ambient Glow */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[350px] bg-[#c026d3]/06 blur-[170px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10 mb-4">
              <InstagramIcon className="w-3.5 h-3.5 text-[#ff6b35]" />
              <span className="text-[10px] font-mono text-[#ff6b35] font-bold">
                07 / INSTAGRAM REELS & SKETCHBOOK
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
              REELS & <span className="text-gradient-saffron">SHORT FILMS</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a89f91] max-w-2xl font-sans">
              Watch embedded Instagram Reels and studio clips directly from <strong className="text-[#f4efe6]">@toonacharya</strong> ({PERSONAL_INFO.stats.instagramPosts} posts). Select any reel below to play it inside the embedded viewer.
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
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#ff6b35] to-[#d946ef] text-[#0a0908] font-bold text-xs tracking-wider uppercase shadow-lg shadow-[#ff6b35]/25 hover:shadow-[#ff6b35]/40 transition-all font-sans self-start md:self-auto"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>FOLLOW @TOONACHARYA</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Embedded Instagram Showcase + Selectable Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Live Embedded Instagram Reel/Post Player */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[380px] rounded-3xl overflow-hidden bg-[#121110] border border-[#f4efe6]/12 shadow-2xl">
              <div className="px-4 py-3 bg-[#181614] border-b border-[#f4efe6]/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#d946ef] animate-pulse" />
                  <span className="text-[11px] font-mono text-[#f4efe6] font-semibold">
                    LIVE INSTAGRAM EMBED
                  </span>
                </div>
                <a
                  href={activePost.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-[#ff6b35] hover:text-[#e5a93b] flex items-center gap-1"
                >
                  Open <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Instagram Official Iframe Embed */}
              <div className="relative w-full bg-[#0a0908] min-h-[540px]">
                <iframe
                  key={activePost.shortcode}
                  src={activePost.embedUrl}
                  title={activePost.title}
                  className="w-full h-[560px] border-0 bg-white"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="px-4 py-3 bg-[#181614] border-t border-[#f4efe6]/10 flex items-center justify-between text-[11px] font-mono text-[#a89f91]">
                <span>{activePost.category}</span>
                <span>{activePost.date}</span>
              </div>
            </div>
          </div>

          {/* Right: 6-Card Selector Grid */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#a89f91] font-bold flex items-center gap-2">
                <Film className="w-4 h-4 text-[#ff6b35]" />
                RECENT @TOONACHARYA REELS & POSTS ({INSTAGRAM_POSTS.length})
              </span>
              <span className="text-[10px] font-mono text-[#e5a93b]">CLICK CARD TO EMBED</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {INSTAGRAM_POSTS.map((post, idx) => {
                const isActive = selectedIndex === idx;
                return (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    onClick={() => {
                      soundManager.playClick();
                      setSelectedIndex(idx);
                    }}
                    onMouseEnter={() => {
                      soundManager.playHover();
                      setCursorLabel('LOAD REEL', 'hover');
                    }}
                    onMouseLeave={resetCursor}
                    className={`group cursor-pointer relative rounded-2xl overflow-hidden bg-[#141210] border transition-all duration-300 shadow-xl flex flex-col ${
                      isActive
                        ? 'border-[#ff6b35] ring-1 ring-[#ff6b35]/40'
                        : 'border-[#f4efe6]/08 hover:border-[#ff6b35]/40'
                    }`}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0a0908]">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-contain brightness-95 group-hover:brightness-100 transition-all duration-300"
                      />
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0a0908] text-[10px] font-mono text-[#ff6b35] border border-[#f4efe6]/10">
                          {post.category}
                        </span>
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                            isActive
                              ? 'bg-[#ff6b35] text-[#0a0908]'
                              : 'bg-[#0a0908] text-[#f4efe6] group-hover:bg-[#ff6b35] group-hover:text-[#0a0908]'
                          }`}
                        >
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        </div>
                      </div>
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
                        <a
                          href={post.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[#e5a93b] hover:text-[#ff6b35] flex items-center gap-1"
                        >
                          {isActive ? 'Playing in Embed' : 'View on IG'} <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
