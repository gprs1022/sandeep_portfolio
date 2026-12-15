import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { InstagramIcon, YoutubeIcon, TelegramIcon, LinkedinIcon, WhatsappIcon } from './SocialIcons';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundManager.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060504] border-t border-[#f4efe6]/08 pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-[#f4efe6] overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] bg-[#ff6b35]/05 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              onClick={() => soundManager.playClick()}
              className="inline-flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff6b35] to-[#e5a93b] p-[1.5px] shadow-lg shadow-[#ff6b35]/20 overflow-hidden">
                <img
                  src={PERSONAL_INFO.portraitImage}
                  alt="Sandeep Singh"
                  className="w-full h-full object-cover object-top rounded-[10px]"
                />
              </div>
              <span className="font-serif-title font-bold text-2xl tracking-tight text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors">
                TOON <span className="text-[#ff6b35]">ACHARYA</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-[#a89f91] max-w-sm font-sans leading-relaxed">
              Senior 2D Animator @ Veyomint • Creator @ToonAcharya. Bringing Indian stories to life with expressive character animation and Adobe Animate CC craft.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`${PERSONAL_INFO.whatsappUrl}?text=${encodeURIComponent('Hi Sandeep, I saw your portfolio and would like to discuss a 2D animation project.')}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="w-9 h-9 rounded-full bg-[#141210] hover:bg-[#25D366] text-[#a89f91] hover:text-[#0a0908] flex items-center justify-center transition-all border border-[#f4efe6]/08"
                aria-label="WhatsApp"
              >
                <WhatsappIcon className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="w-9 h-9 rounded-full bg-[#141210] hover:bg-[#0a66c2] text-[#a89f91] hover:text-white flex items-center justify-center transition-all border border-[#f4efe6]/08"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="w-9 h-9 rounded-full bg-[#141210] hover:bg-[#ff6b35] text-[#a89f91] hover:text-[#0a0908] flex items-center justify-center transition-all border border-[#f4efe6]/08"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.youtube}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="w-9 h-9 rounded-full bg-[#141210] hover:bg-[#ff0000] text-[#a89f91] hover:text-white flex items-center justify-center transition-all border border-[#f4efe6]/08"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.telegram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="w-9 h-9 rounded-full bg-[#141210] hover:bg-[#0284c7] text-[#a89f91] hover:text-white flex items-center justify-center transition-all border border-[#f4efe6]/08"
                aria-label="Telegram"
              >
                <TelegramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Site Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#ff6b35]">
                PAGES
              </span>
              <ul className="space-y-2 text-xs text-[#a89f91]">
                <li>
                  <Link to="/" onClick={() => soundManager.playClick()} className="hover:text-[#f4efe6] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/work" onClick={() => soundManager.playClick()} className="hover:text-[#f4efe6] transition-colors">
                    Work & Stories
                  </Link>
                </li>
                <li>
                  <Link to="/process" onClick={() => soundManager.playClick()} className="hover:text-[#f4efe6] transition-colors">
                    Process & Pipeline
                  </Link>
                </li>
                <li>
                  <Link to="/characters" onClick={() => soundManager.playClick()} className="hover:text-[#f4efe6] transition-colors">
                    The Characters
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#e5a93b]">
                EXPLORE
              </span>
              <ul className="space-y-2 text-xs text-[#a89f91]">
                <li>
                  <Link to="/about" onClick={() => soundManager.playClick()} className="hover:text-[#f4efe6] transition-colors">
                    About Sandeep
                  </Link>
                </li>
                <li>
                  <Link to="/contact" onClick={() => soundManager.playClick()} className="hover:text-[#f4efe6] transition-colors">
                    Contact & Inquiry
                  </Link>
                </li>
                <li>
                  <a href={PERSONAL_INFO.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-[#f4efe6] transition-colors">
                    Community
                  </a>
                </li>
                <li>
                  <a href={PERSONAL_INFO.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#f4efe6] transition-colors">
                    Toon Acharya (@ToonAcharya)
                  </a>
                </li>
                <li>
                  <a href={PERSONAL_INFO.scaryCrowYoutube} target="_blank" rel="noopener noreferrer" className="hover:text-[#f4efe6] transition-colors">
                    Scary Crow (@ScaryCrow-v8v)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Back to Top */}
          <div className="md:col-span-3 flex md:justify-end">
            <button
              onClick={scrollToTop}
              onMouseEnter={() => {
                soundManager.playHover();
                setCursorLabel('TOP', 'hover');
              }}
              onMouseLeave={resetCursor}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#121110] hover:bg-[#1e1b18] border border-[#f4efe6]/10 text-xs font-mono text-[#f4efe6] hover:border-[#ff6b35] transition-all"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-4 h-4 text-[#ff6b35]" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright & Signoff */}
        <div className="pt-8 border-t border-[#f4efe6]/06 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#a89f91]">
          <div>
            © {PERSONAL_INFO.currentYear} Sandeep Singh. All rights reserved.
          </div>

          <div className="flex items-center gap-1 text-[11px]">
            <span>Crafted for Indian 2D Animation & Storytelling</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
