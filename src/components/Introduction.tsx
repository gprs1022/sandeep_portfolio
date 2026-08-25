import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Clock, Layers, BookOpen, Video } from 'lucide-react';

export const Introduction: React.FC = () => {
  const pillars = [
    { icon: Sparkles, title: 'Character Animation', desc: 'Crafting lifelike weight, expressive micro-smiles, and fluid acting.' },
    { icon: Heart, title: 'Indian Storytelling', desc: 'Bringing ancient lore, traditional characters, and cultural nuances to life.' },
    { icon: Clock, title: 'Timing & Spacing', desc: 'Calibrating extreme poses, snap timing, and organic squash-and-stretch.' },
    { icon: Video, title: 'YouTube Creation', desc: 'Sharing weekly breakdowns, rig workflows, and animation experiments.' },
    { icon: BookOpen, title: 'Animation Education', desc: 'Empowering the next generation of 2D creators with behind-the-scenes lessons.' },
    { icon: Layers, title: 'Hybrid Pipelines', desc: 'Fusing traditional frame-by-frame linework with fast cutout puppet rigs.' }
  ];

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0c0b0a] border-y border-[#f4efe6]/06 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-[#ff6b35]/06 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto">
        {/* Section Tag */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="h-px w-8 bg-[#ff6b35]" />
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#ff6b35] font-sans">
            CRAFT PHILOSOPHY
          </span>
          <span className="h-px w-8 bg-[#ff6b35]" />
        </div>

        {/* Big Statement Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-12"
        >
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-serif-title text-[#f4efe6] leading-[1.15]">
            "Animation isn't just movement.{' '}
            <span className="text-gradient-saffron block mt-2 italic font-normal">
              It's emotion, timing and storytelling."
            </span>
          </h2>
          
          <p className="mt-8 text-base sm:text-lg text-[#a89f91] max-w-2xl mx-auto font-sans leading-relaxed">
            I believe every line holds a pulse. My journey is focused on exploring Indian cultural memory, traditional character silhouettes, and relatable everyday emotion through the language of 2D animation.
          </p>
        </motion.div>

        {/* Animated Marquee / Infinite Running Ticker */}
        <div className="relative w-full overflow-hidden py-4 my-10 bg-[#121110]/60 border-y border-[#f4efe6]/08 backdrop-blur-md rounded-2xl">
          <div className="flex w-max animate-[marquee_25s_linear_infinite] space-x-12">
            {[...Array(2)].map((_, groupIdx) => (
              <div key={groupIdx} className="flex items-center space-x-10 text-xs sm:text-sm uppercase tracking-[0.25em] font-bold text-[#e5a93b]">
                <span className="flex items-center gap-2">✦ 2D CHARACTER ANIMATION</span>
                <span className="text-[#a89f91]">•</span>
                <span className="flex items-center gap-2">✦ INDIAN FOLK STORYTELLING</span>
                <span className="text-[#a89f91]">•</span>
                <span className="flex items-center gap-2">✦ CUTOUT RIGGING & DEFORMERS</span>
                <span className="text-[#a89f91]">•</span>
                <span className="flex items-center gap-2">✦ PHONEMIC LIP-SYNC</span>
                <span className="text-[#a89f91]">•</span>
                <span className="flex items-center gap-2">✦ YOUTUBE & BEHIND-THE-SCENES</span>
                <span className="text-[#a89f91]">•</span>
                <span className="flex items-center gap-2">✦ FRAME-BY-FRAME EXPRESSION</span>
                <span className="text-[#a89f91]">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Craft Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-[#141210] border border-[#f4efe6]/08 hover:border-[#ff6b35]/40 transition-all group hover:-translate-y-1 shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-[#ff6b35]/10 text-[#ff6b35] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#ff6b35] group-hover:text-[#0a0908] transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif-title font-bold text-[#f4efe6] mb-2 group-hover:text-[#ff6b35] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#a89f91] leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
