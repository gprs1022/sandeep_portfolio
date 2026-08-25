import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { InstagramIcon, YoutubeIcon, TelegramIcon } from './SocialIcons';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [selectedProjectCategory, setSelectedProjectCategory] = useState('Character Animation');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const projectTypes = [
    'Character Animation',
    'Short-Form Film',
    '2D Rigging & Puppet',
    'Commercial / Brand Story',
    'YouTube / Series Collab'
  ];

  const handleCopyEmail = () => {
    soundManager.playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.8 }
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playClick();
    setFormSubmitted(true);
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.7 }
    });
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0908] overflow-hidden">
      {/* Dramatic Saffron & Gold Radial Background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-t from-[#ff6b35]/15 via-[#e5a93b]/05 to-transparent blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Master Headline */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181614] border border-[#f4efe6]/10">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#f4efe6] font-bold">
              AVAILABLE FOR SELECT COMMISSIONS & COLLABS
            </span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif-title font-bold text-[#f4efe6] tracking-tight leading-[1.08]"
          >
            HAVE A STORY <span className="text-gradient-saffron block mt-2">TO TELL?</span>
          </motion.h2>

          <p className="text-base sm:text-xl text-[#a89f91] max-w-xl mx-auto font-sans leading-relaxed">
            Let's create something worth watching.
          </p>

          {/* Quick Copy Email Pill */}
          <div className="pt-2 flex justify-center">
            <button
              onClick={handleCopyEmail}
              onMouseEnter={() => {
                soundManager.playHover();
                setCursorLabel('COPY EMAIL', 'hover');
              }}
              onMouseLeave={resetCursor}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#181614] hover:bg-[#201d19] border border-[#f4efe6]/15 text-xs sm:text-sm font-mono text-[#f4efe6] hover:border-[#ff6b35] transition-all shadow-xl group"
            >
              <Mail className="w-4 h-4 text-[#ff6b35]" />
              <span>{PERSONAL_INFO.email}</span>
              {copied ? (
                <span className="text-[#10b981] flex items-center gap-1 font-bold">
                  <Check className="w-3.5 h-3.5" /> Copied!
                </span>
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#a89f91] group-hover:text-[#ff6b35] transition-colors" />
              )}
            </button>
          </div>
        </div>

        {/* Interactive Contact & Project Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-8 p-6 sm:p-10 rounded-3xl bg-[#121110] border border-[#f4efe6]/10 shadow-2xl">
            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#10b981]/20 text-[#10b981] mx-auto flex items-center justify-center">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif-title font-bold text-[#f4efe6]">
                  Message Received!
                </h3>
                <p className="text-sm text-[#a89f91] max-w-md mx-auto">
                  Thank you for reaching out. Sandeep will review your brief and get back to you within 24–48 hours.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#181614] border border-[#f4efe6]/10 text-xs font-mono text-[#f4efe6] hover:border-[#ff6b35]"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Project Category Pills */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#a89f91] mb-3">
                    WHAT ARE WE BUILDING?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => {
                          soundManager.playClick();
                          setSelectedProjectCategory(type);
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs font-sans font-medium transition-all ${
                          selectedProjectCategory === type
                            ? 'bg-[#ff6b35] text-[#0a0908] font-bold shadow-md shadow-[#ff6b35]/25'
                            : 'bg-[#181614] text-[#a89f91] hover:text-[#f4efe6] border border-[#f4efe6]/08'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#a89f91] mb-2">
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maya Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#181614] border border-[#f4efe6]/10 text-sm text-[#f4efe6] placeholder-[#a89f91]/40 focus:outline-none focus:border-[#ff6b35] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#a89f91] mb-2">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@studio.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#181614] border border-[#f4efe6]/10 text-sm text-[#f4efe6] placeholder-[#a89f91]/40 focus:outline-none focus:border-[#ff6b35] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#a89f91] mb-2">
                    PROJECT VISION & TIMELINE
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your concept, character inspirations, estimated duration or target deadline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#181614] border border-[#f4efe6]/10 text-sm text-[#f4efe6] placeholder-[#a89f91]/40 focus:outline-none focus:border-[#ff6b35] transition-colors resize-none"
                  />
                </div>

                {/* Submit Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    onMouseEnter={() => {
                      soundManager.playHover();
                      setCursorLabel('SEND BRIEF', 'hover');
                    }}
                    onMouseLeave={resetCursor}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#ff6b35] via-[#e85d04] to-[#f48c06] text-[#0a0908] font-bold text-sm tracking-wider uppercase shadow-xl shadow-[#ff6b35]/25 hover:shadow-[#ff6b35]/40 hover:scale-[1.02] active:scale-[0.98] transition-all font-sans"
                  >
                    <span>START A PROJECT</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <a
                    href={`mailto:${PERSONAL_INFO.email}?subject=2D%20Animation%20Project%20Inquiry`}
                    onClick={() => soundManager.playClick()}
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#181614] hover:bg-[#201d19] border border-[#f4efe6]/12 text-xs font-bold tracking-wider uppercase text-[#f4efe6] hover:border-[#ff6b35] transition-all font-sans"
                  >
                    <Mail className="w-4 h-4 text-[#ff6b35]" />
                    <span>EMAIL DIRECTLY</span>
                  </a>
                </div>

              </form>
            )}
          </div>

          {/* Right Column: Social & Hub Links */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Instagram Card */}
            <a
              href={PERSONAL_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="p-5 rounded-2xl bg-[#121110] border border-[#f4efe6]/08 hover:border-[#ff6b35]/40 transition-all flex items-center justify-between group shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff6b35] to-[#d946ef] text-[#0a0908] flex items-center justify-center font-bold">
                  <InstagramIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors">
                    Instagram
                  </div>
                  <div className="text-[11px] text-[#a89f91]">@toonacharya</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#a89f91] group-hover:text-[#ff6b35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* YouTube Card */}
            <a
              href={PERSONAL_INFO.youtube}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="p-5 rounded-2xl bg-[#121110] border border-[#f4efe6]/08 hover:border-[#ff6b35]/40 transition-all flex items-center justify-between group shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#ff0000] text-white flex items-center justify-center font-bold">
                  <YoutubeIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors">
                    YouTube
                  </div>
                  <div className="text-[11px] text-[#a89f91]">Toon Acharya Channel</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#a89f91] group-hover:text-[#ff6b35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Telegram Community */}
            <a
              href={PERSONAL_INFO.telegram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="p-5 rounded-2xl bg-[#121110] border border-[#f4efe6]/08 hover:border-[#ff6b35]/40 transition-all flex items-center justify-between group shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0284c7] text-white flex items-center justify-center font-bold">
                  <TelegramIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors">
                    Telegram Community
                  </div>
                  <div className="text-[11px] text-[#a89f91]">t.me/Toonacharya</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#a89f91] group-hover:text-[#ff6b35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Direct Email Card */}
            <div className="p-5 rounded-2xl bg-[#181614] border border-[#f4efe6]/08">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#e5a93b] font-bold block mb-1">
                LOCATION & TIME
              </span>
              <div className="text-xs text-[#f4efe6] font-semibold">India Standard Time (IST / UTC+5:30)</div>
              <div className="text-[11px] text-[#a89f91] mt-1">Available for worldwide remote collaboration</div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
