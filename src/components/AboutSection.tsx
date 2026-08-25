import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, PenTool, Compass, Film } from 'lucide-react';
import { TOOLKIT_CATEGORIES } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-section" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0908] overflow-hidden">
      {/* Warm Ambient Glow */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[350px] bg-[#ff6b35]/08 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* Main About Biography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait & Decorative Frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-[#ff6b35]/40 via-[#e5a93b]/20 to-transparent shadow-2xl">
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#141210] border border-[#f4efe6]/10 group">
                {/* Artist Portrait Image */}
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
                  alt="Sandeep Singh - 2D Animator (Toon Acharya)"
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 brightness-90 group-hover:brightness-100"
                />

                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-transparent opacity-80" />

                {/* Corner Film Tags */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0a0908]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#f4efe6]/10">
                  <span className="w-2 h-2 rounded-full bg-[#ff6b35] animate-pulse" />
                  <span className="text-[10px] font-mono text-[#f4efe6]">SANDEEP SINGH</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0a0908]/85 border border-[#f4efe6]/10 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-[#f4efe6]">Sandeep Singh</div>
                      <div className="text-[11px] text-[#e5a93b]">2D Animator • Toon Acharya</div>
                    </div>
                    <span className="text-[10px] font-mono text-[#a89f91] px-2 py-0.5 rounded bg-[#1e1b18]">
                      EST. 2026
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Emotional Biography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10">
              <span className="text-[10px] font-mono text-[#ff6b35] font-bold">06 / BIOGRAPHY</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#f4efe6] tracking-tight leading-[1.1]">
              THE PERSON BEHIND <span className="text-gradient-saffron block">THE FRAMES</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#a89f91] font-sans leading-relaxed">
              <p>
                I'm <strong className="text-[#f4efe6]">Sandeep Singh</strong>, a 2D animator and creator building my journey one frame at a time. I love creating expressive characters, experimenting with movement and exploring the infinite possibilities of visual storytelling.
              </p>
              <p>
                My work is especially inspired by <span className="text-[#e5a93b]">Indian characters, culture and stories</span> — bringing familiar visual elements, traditional folk textures, classical lore and rich everyday emotions into the world of animation.
              </p>
              <p>
                Alongside production work, I share my creative process, rigging experiments and journey through online content and tutorials — helping fellow creators discover the craft and discipline behind the finished frame.
              </p>
            </div>

            {/* Handwritten Signature */}
            <div className="pt-6 border-t border-[#f4efe6]/08 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#a89f91] block mb-1">
                  ARTIST SIGNATURE
                </span>
                <span className="font-handwriting text-4xl sm:text-5xl text-[#ff6b35] select-none block">
                  Sandeep Singh
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#e5a93b] bg-[#181614] px-3 py-1.5 rounded-lg border border-[#f4efe6]/08">
                  📍 Based in India • Working Worldwide
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* 15. ANIMATION TOOLKIT */}
        <div className="pt-16 border-t border-[#f4efe6]/08 space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#e5a93b]" />
              <span className="text-[10px] font-mono text-[#e5a93b] font-bold uppercase tracking-wider">
                CORE DISCIPLINES
              </span>
            </div>
            <h3 className="text-3xl sm:text-5xl font-serif-title font-bold text-[#f4efe6]">
              MY <span className="text-gradient-saffron">TOOLKIT</span>
            </h3>
            <p className="mt-3 text-sm text-[#a89f91] max-w-xl mx-auto">
              Mastering the principles of animation, character acting, and Indian visual development across three primary pillars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOOLKIT_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-3xl bg-[#141210] border border-[#f4efe6]/08 hover:border-[#ff6b35]/30 transition-all group flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#ff6b35]/15 text-[#ff6b35] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    {idx === 0 ? <Film className="w-5 h-5" /> : idx === 1 ? <PenTool className="w-5 h-5" /> : <Compass className="w-5 h-5" />}
                  </div>

                  <h4 className="text-xl font-serif-title font-bold text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors mb-2">
                    {cat.title}
                  </h4>
                  <p className="text-xs text-[#a89f91] mb-6 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="space-y-3">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3 rounded-xl bg-[#0c0b0a] border border-[#f4efe6]/06 flex items-center justify-between"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#f4efe6]">{skill.name}</div>
                          <div className="text-[10px] text-[#a89f91] mt-0.5">{skill.highlight}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#1e1b18] text-[#e5a93b]">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
