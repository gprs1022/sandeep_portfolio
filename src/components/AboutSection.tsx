import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, PenTool, Compass, Film, Briefcase, GraduationCap, ArrowUpRight, MapPin } from 'lucide-react';
import {
  TOOLKIT_CATEGORIES,
  PERSONAL_INFO,
  EXPERIENCE_LIST,
  EDUCATION_LIST,
  LINKEDIN_SKILLS,
} from '../data/portfolioData';
import { LinkedinIcon, WhatsappIcon } from './SocialIcons';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-section" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0908] overflow-hidden">
      {/* Warm Ambient Glow */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[350px] bg-[#ff6b35]/08 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto space-y-24">
        {/* Main About Biography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Real Portrait & Decorative Frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md rounded-3xl p-1.5 bg-gradient-to-b from-[#ff6b35]/40 via-[#e5a93b]/20 to-transparent shadow-2xl">
              <div className="relative w-full rounded-[22px] overflow-hidden bg-[#141210] border border-[#f4efe6]/10 group">
                {/* 1:1 Square Frame matching Sandeep's Profile Photo */}
                <div className="relative aspect-square w-full overflow-hidden bg-[#0a0908]">
                  <img
                    src={PERSONAL_INFO.portraitImage}
                    alt="Sandeep Singh - Senior 2D Animator (Toon Acharya)"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                  />

                  {/* Corner Film Tag */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0a0908]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#f4efe6]/10">
                    <span className="w-2 h-2 rounded-full bg-[#ff6b35] animate-pulse" />
                    <span className="text-[10px] font-mono text-[#f4efe6]">SANDEEP SINGH</span>
                  </div>
                </div>

                {/* Clean Info Footer Below Portrait */}
                <div className="p-4 bg-[#0f0d0c] border-t border-[#f4efe6]/10 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#f4efe6]">Sandeep Singh</div>
                    <div className="text-[11px] text-[#e5a93b]">Senior 2D Animator @ Veyomint • @ToonAcharya</div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <a
                      href={`${PERSONAL_INFO.whatsappUrl}?text=${encodeURIComponent('Hi Sandeep, I saw your 2D animation portfolio and would like to connect.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp Sandeep Singh"
                      className="text-[10px] font-mono text-[#25D366] hover:text-[#f4efe6] px-2.5 py-1.5 rounded-lg bg-[#1e1b18] border border-[#25D366]/30 flex items-center gap-1"
                    >
                      <WhatsappIcon className="w-3 h-3" />
                      <span>WA</span>
                    </a>
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Sandeep Singh"
                      className="text-[10px] font-mono text-[#38bdf8] hover:text-[#f4efe6] px-2.5 py-1.5 rounded-lg bg-[#1e1b18] border border-[#38bdf8]/30 flex items-center gap-1"
                    >
                      <LinkedinIcon className="w-3 h-3" />
                      <span>IN</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Verified Biography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10">
              <span className="text-[10px] font-mono text-[#ff6b35] font-bold">06 / BIOGRAPHY</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#f4efe6] tracking-tight leading-[1.1]">
              THE PERSON BEHIND <span className="text-gradient-saffron block">THE FRAMES</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#a89f91] font-sans leading-relaxed">
              {PERSONAL_INFO.longBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Handwritten Signature & Location */}
            <div className="pt-6 border-t border-[#f4efe6]/08 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#a89f91] block mb-1">
                  ARTIST SIGNATURE
                </span>
                <span className="font-handwriting text-4xl sm:text-5xl text-[#ff6b35] select-none block">
                  Sandeep Singh
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#e5a93b] bg-[#181614] px-3.5 py-2 rounded-xl border border-[#f4efe6]/08">
                  <MapPin className="w-3.5 h-3.5 text-[#ff6b35]" />
                  {PERSONAL_INFO.location}
                </span>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#f4efe6] hover:text-[#38bdf8] bg-[#181614] px-3.5 py-2 rounded-xl border border-[#f4efe6]/12 hover:border-[#38bdf8]/40 transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-[#0a66c2]" />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Experience & Education Section */}
        <div className="pt-16 border-t border-[#f4efe6]/08 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10">
              <Briefcase className="w-3.5 h-3.5 text-[#ff6b35]" />
              <span className="text-[10px] font-mono text-[#ff6b35] font-bold uppercase tracking-wider">
                EXPERIENCE
              </span>
            </div>

            {EXPERIENCE_LIST.map((exp) => (
              <div
                key={exp.company}
                className="p-6 sm:p-8 rounded-3xl bg-[#141210] border border-[#f4efe6]/08 space-y-4 shadow-xl"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-serif-title font-bold text-[#f4efe6]">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-sm text-[#e5a93b] font-medium">
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline inline-flex items-center gap-1"
                      >
                        {exp.company} <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <span className="text-[#a89f91]">• {exp.location}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#ff6b35]/15 border border-[#ff6b35]/30 text-xs font-mono text-[#ff6b35] font-bold">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5 pt-2">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#a89f91] leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b35] mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* LinkedIn Verified Skills */}
                <div className="pt-4 border-t border-[#f4efe6]/08">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#a89f91] mb-2.5">
                    CORE ANIMATION SKILLS
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {LINKEDIN_SKILLS.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full bg-[#0c0b0a] border border-[#f4efe6]/08 text-[11px] text-[#f4efe6]/90 font-sans"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10">
              <GraduationCap className="w-3.5 h-3.5 text-[#e5a93b]" />
              <span className="text-[10px] font-mono text-[#e5a93b] font-bold uppercase tracking-wider">
                EDUCATION
              </span>
            </div>

            <div className="space-y-4">
              {EDUCATION_LIST.map((edu) => (
                <div
                  key={edu.institution}
                  className="p-5 rounded-2xl bg-[#141210] border border-[#f4efe6]/08 hover:border-[#e5a93b]/30 transition-colors"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#ff6b35] font-bold">
                    {edu.period}
                  </span>
                  <h4 className="text-base font-serif-title font-bold text-[#f4efe6] mt-1">
                    {edu.institution}
                  </h4>
                  <p className="text-xs text-[#a89f91] mt-1">{edu.degree}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ANIMATION TOOLKIT */}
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
              Combining Adobe Animate CC production craft, expressive character acting, and Hindi visual storytelling across three core pillars.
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
                        className="p-3 rounded-xl bg-[#0c0b0a] border border-[#f4efe6]/06 flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#f4efe6]">{skill.name}</div>
                          <div className="text-[10px] text-[#a89f91] mt-0.5">{skill.highlight}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#1e1b18] text-[#e5a93b] flex-shrink-0">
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
