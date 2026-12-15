import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Volume2, VolumeX, Film } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

interface NavbarProps {
  onOpenShowreel?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenShowreel }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'WORK', path: '/work' },
    { name: 'PROCESS', path: '/process' },
    { name: 'CHARACTERS', path: '/characters' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const toggleSound = () => {
    const active = soundManager.toggle();
    setSoundEnabled(active);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0a0908]/85 backdrop-blur-xl border-b border-[#f4efe6]/10 py-3 shadow-2xl shadow-black/40'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => soundManager.playClick()}
            onMouseEnter={() => setCursorLabel('TOON ACHARYA', 'hover')}
            onMouseLeave={resetCursor}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff6b35] via-[#e85d04] to-[#e5a93b] p-[1.5px] shadow-lg shadow-[#ff6b35]/20 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
              <img
                src={PERSONAL_INFO.portraitImage}
                alt="Sandeep Singh"
                className="w-full h-full object-cover object-top rounded-[10px]"
              />
            </div>

            <div className="flex flex-col">
              <span className="font-serif-title font-bold text-lg sm:text-xl tracking-tight text-[#f4efe6] group-hover:text-[#ff6b35] transition-colors leading-none">
                TOON <span className="text-[#ff6b35]">ACHARYA</span>
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#a89f91] uppercase font-sans mt-0.5">
                Sandeep Singh
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#181614]/70 border border-[#f4efe6]/08 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onMouseEnter={() => {
                    soundManager.playHover();
                    setCursorLabel('EXPLORE', 'hover');
                  }}
                  onMouseLeave={resetCursor}
                  onClick={() => soundManager.playClick()}
                  className={`relative px-4 py-2 text-xs font-semibold tracking-wider transition-colors rounded-full font-sans ${
                    isActive
                      ? 'text-[#0a0908]'
                      : 'text-[#a89f91] hover:text-[#f4efe6]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-[#f4efe6] rounded-full z-0"
                      transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Audio Feedback Toggle */}
            <button
              onClick={toggleSound}
              onMouseEnter={() => {
                soundManager.playHover();
                setCursorLabel(soundEnabled ? 'MUTE FX' : 'SOUND FX', 'hover');
              }}
              onMouseLeave={resetCursor}
              className={`p-2.5 rounded-full border transition-all ${
                soundEnabled
                  ? 'bg-[#ff6b35]/20 border-[#ff6b35] text-[#ff6b35]'
                  : 'bg-[#181614] border-[#f4efe6]/10 text-[#a89f91] hover:text-[#f4efe6]'
              }`}
              title={soundEnabled ? 'Audio feedback ON' : 'Audio feedback OFF'}
              aria-label="Toggle UI Audio"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Watch Showreel Quick Button */}
            {onOpenShowreel && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  onOpenShowreel();
                }}
                onMouseEnter={() => {
                  soundManager.playHover();
                  setCursorLabel('REEL', 'reel');
                }}
                onMouseLeave={resetCursor}
                className="hidden xl:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider text-[#e5a93b] border border-[#e5a93b]/30 rounded-full hover:bg-[#e5a93b]/10 transition-all font-sans"
              >
                <Film className="w-3.5 h-3.5" />
                <span>SHOWREEL</span>
              </button>
            )}

            {/* Primary CTA */}
            <Link
              to="/contact"
              onClick={() => soundManager.playClick()}
              onMouseEnter={() => {
                soundManager.playHover();
                setCursorLabel("LET'S TALK", 'hover');
              }}
              onMouseLeave={resetCursor}
              className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff6b35] to-[#e85d04] text-[#0a0908] font-bold text-xs tracking-wider shadow-lg shadow-[#ff6b35]/25 hover:shadow-[#ff6b35]/40 hover:scale-[1.03] active:scale-[0.98] transition-all font-sans"
            >
              <span>LET'S CREATE</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleSound}
              className="p-2 text-[#a89f91] hover:text-[#f4efe6]"
              aria-label="Toggle Sound"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#ff6b35]" /> : <VolumeX className="w-4 h-4 text-[#a89f91]" />}
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 rounded-lg bg-[#181614] border border-[#f4efe6]/10 text-[#f4efe6]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0a0908]/98 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-8 px-6 lg:hidden"
          >
            <div className="flex flex-col space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] text-[#ff6b35] font-semibold">
                NAVIGATION
              </span>

              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => {
                      soundManager.playClick();
                      setMobileMenuOpen(false);
                    }}
                    className={`block py-3 text-2xl font-serif-title tracking-tight transition-colors ${
                      location.pathname === link.path
                        ? 'text-[#ff6b35]'
                        : 'text-[#f4efe6] hover:text-[#ff6b35]'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              {onOpenShowreel && (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setMobileMenuOpen(false);
                    onOpenShowreel();
                  }}
                  className="flex items-center gap-3 py-3 text-xl font-serif-title text-[#e5a93b]"
                >
                  <Film className="w-5 h-5" />
                  <span>WATCH SHOWREEL</span>
                </button>
              )}
            </div>

            <div className="pt-6 border-t border-[#f4efe6]/10">
              <Link
                to="/contact"
                onClick={() => {
                  soundManager.playClick();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#ff6b35] to-[#e85d04] text-[#0a0908] font-bold text-center flex items-center justify-center gap-2 shadow-lg shadow-[#ff6b35]/25"
              >
                <span>LET'S CREATE TOGETHER</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="flex justify-between items-center mt-6 text-xs text-[#a89f91]">
                <span>@toonacharya</span>
                <span>sandeepsingh957528@gmail.com</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
