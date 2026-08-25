import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, ArrowDown } from 'lucide-react';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

interface HeroProps {
  onOpenShowreel: () => void;
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenShowreel, onExploreClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);

  // Scroll parallax
  const { scrollY } = useScroll();
  const yParallaxText = useTransform(scrollY, [0, 600], [0, 80]);
  const yParallaxArt = useTransform(scrollY, [0, 600], [0, -60]);

  // Character blinking timer
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  // Floating canvas ember particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = 45;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 0.8,
      speedY: -(Math.random() * 0.4 + 0.15),
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.6 + 0.2,
      color: Math.random() > 0.4 ? '#ff6b35' : '#e5a93b',
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Mouse Parallax for hero art
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    setMouseOffset({ x, y });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0a0908]"
    >
      {/* Background canvas particle system */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-70"
      />

      {/* Atmospheric Ambient Glow Orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#ff6b35]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] bg-[#e5a93b]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-[#b45309]/15 rounded-full blur-[130px] pointer-events-none" />

      {/* Background Frame Grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#f4efe6_1px,transparent_1px),linear-gradient(to_bottom,#f4efe6_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[75vh]">
        
        {/* Left / Center: Editorial Copy & CTAs */}
        <motion.div
          style={{ y: yParallaxText }}
          className="lg:col-span-7 flex flex-col items-start justify-center space-y-6 sm:space-y-8"
        >
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#181614]/90 border border-[#f4efe6]/12 shadow-md backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#ff6b35] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#a89f91] font-sans">
              2D ANIMATOR • STORYTELLER • CREATOR
            </span>
          </motion.div>

          {/* Master Headline */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-7xl font-bold font-serif-title tracking-tight leading-[1.08] text-[#f4efe6]"
            >
              I bring stories to life,{' '}
              <span className="text-gradient-saffron block italic font-normal">
                one frame at a time.
              </span>
            </motion.h1>
          </div>

          {/* Supporting Bio Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-base sm:text-lg md:text-xl text-[#a89f91] max-w-xl font-sans leading-relaxed font-normal"
          >
            I'm <span className="text-[#f4efe6] font-semibold">Sandeep Singh</span> (Toon Acharya) — a 2D animator and creator exploring Indian stories, rich character expressions, and imaginative visual craft through hand-drawn and hybrid animation.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2"
          >
            {/* Primary CTA: Watch Showreel */}
            <button
              onClick={() => {
                soundManager.playClick();
                onOpenShowreel();
              }}
              onMouseEnter={() => {
                soundManager.playHover();
                setCursorLabel('PLAY REEL', 'reel');
              }}
              onMouseLeave={resetCursor}
              className="group relative inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-[#ff6b35] via-[#e85d04] to-[#f48c06] text-[#0a0908] font-bold text-sm tracking-wider uppercase shadow-xl shadow-[#ff6b35]/25 hover:shadow-[#ff6b35]/40 hover:scale-[1.03] active:scale-[0.98] transition-all"
            >
              <div className="w-6 h-6 rounded-full bg-[#0a0908] text-[#f4efe6] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </div>
              <span>WATCH SHOWREEL</span>
            </button>

            {/* Secondary CTA: Explore Work */}
            <button
              onClick={() => {
                soundManager.playClick();
                if (onExploreClick) {
                  onExploreClick();
                } else {
                  const target = document.getElementById('selected-stories');
                  target?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              onMouseEnter={() => {
                soundManager.playHover();
                setCursorLabel('EXPLORE', 'hover');
              }}
              onMouseLeave={resetCursor}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#181614] hover:bg-[#221f1b] border border-[#f4efe6]/12 text-[#f4efe6] font-semibold text-sm tracking-wider hover:border-[#ff6b35]/50 transition-all font-sans"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowDown className="w-4 h-4 text-[#ff6b35] animate-bounce" />
            </button>
          </motion.div>

          {/* Quick HUD Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="grid grid-cols-3 gap-6 pt-4 border-t border-[#f4efe6]/08 w-full max-w-lg"
          >
            <div>
              <div className="text-2xl sm:text-3xl font-serif-title font-bold text-[#f4efe6]">24 <span className="text-[#ff6b35] text-base font-sans">FPS</span></div>
              <div className="text-[11px] text-[#a89f91] uppercase tracking-wider mt-0.5">Hand-Drawn Timing</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif-title font-bold text-[#f4efe6]">100% <span className="text-[#e5a93b] text-base font-sans">IND</span></div>
              <div className="text-[11px] text-[#a89f91] uppercase tracking-wider mt-0.5">Indian Storytelling</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif-title font-bold text-[#f4efe6]">2D <span className="text-[#ff6b35] text-base font-sans">RIG</span></div>
              <div className="text-[11px] text-[#a89f91] uppercase tracking-wider mt-0.5">Cutout & Hybrid</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Cinematic Animated Character Art Frame */}
        <motion.div
          style={{ y: yParallaxArt }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          {/* Outer glowing frame */}
          <div
            className="relative w-full max-w-md aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-[#ff6b35]/30 via-[#e5a93b]/15 to-transparent shadow-2xl backdrop-blur-sm group"
            style={{
              transform: `perspective(1000px) rotateY(${mouseOffset.x * 12}deg) rotateX(${-mouseOffset.y * 12}deg)`,
              transition: 'transform 0.15s ease-out'
            }}
          >
            {/* Inner frame */}
            <div className="relative w-full h-full rounded-[22px] bg-[#121110] border border-[#f4efe6]/10 overflow-hidden flex items-center justify-center">
              
              {/* Studio Backdrop Light */}
              <div className="absolute inset-0 bg-radial from-[#ff6b35]/20 via-[#181614] to-[#0a0908]" />

              {/* Character Animated Illustration / SVG Artwork */}
              <div className="relative w-full h-full flex flex-col items-center justify-center p-6 select-none">
                
                {/* SVG Animated Character */}
                <svg
                  viewBox="0 0 400 480"
                  className="w-full h-full max-h-[380px] drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)]"
                >
                  {/* Aura Halo Glow */}
                  <circle cx="200" cy="200" r="140" fill="url(#haloGlow)" opacity="0.7" className="animate-pulse" />

                  <defs>
                    <radialGradient id="haloGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.4" />
                      <stop offset="60%" stopColor="#e5a93b" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#0a0908" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="turbanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff6b35" />
                      <stop offset="50%" stopColor="#f48c06" />
                      <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                    <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#7dd3fc" />
                      <stop offset="100%" stopColor="#0284c7" />
                    </linearGradient>
                    <linearGradient id="fluteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#fef08a" />
                      <stop offset="50%" stopColor="#e5a93b" />
                      <stop offset="100%" stopColor="#b45309" />
                    </linearGradient>
                  </defs>

                  {/* Peacock Feather on Crown */}
                  <g className="animate-float" style={{ transformOrigin: '200px 100px' }}>
                    <path d="M200,105 Q170,40 185,15 Q215,25 205,100 Z" fill="#059669" opacity="0.9" />
                    <ellipse cx="190" cy="40" rx="14" ry="22" fill="#0284c7" />
                    <circle cx="190" cy="40" r="8" fill="#e5a93b" />
                    <circle cx="190" cy="40" r="4" fill="#0f172a" />
                  </g>

                  {/* Turban / Pagdi folds */}
                  <path d="M140,140 C140,90 260,90 260,140 C270,165 250,185 240,180 C210,165 190,165 160,180 C150,185 130,165 140,140 Z" fill="url(#turbanGrad)" stroke="#ffedd5" strokeWidth="2" />
                  <path d="M150,120 Q200,95 250,120" stroke="#fde047" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <circle cx="200" cy="115" r="7" fill="#dc2626" stroke="#fef08a" strokeWidth="2" />

                  {/* Character Face */}
                  <path d="M160,165 Q200,170 240,165 Q245,230 200,245 Q155,230 160,165 Z" fill="url(#skinGrad)" stroke="#38bdf8" strokeWidth="2" />
                  
                  {/* Tilak on forehead */}
                  <path d="M197,165 L203,165 L202,185 L198,185 Z" fill="#fef08a" />
                  <circle cx="200" cy="190" r="2.5" fill="#dc2626" />

                  {/* Eyebrows */}
                  <path d="M172,192 Q183,186 192,190" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M208,190 Q217,186 228,192" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" fill="none" />

                  {/* Eyes (With dynamic blink state) */}
                  {isBlinking ? (
                    <>
                      <path d="M172,204 Q182,208 192,204" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" fill="none" />
                      <path d="M208,204 Q218,208 228,204" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" fill="none" />
                    </>
                  ) : (
                    <>
                      <ellipse cx="182" cy="204" rx="8" ry="6" fill="#ffffff" />
                      <circle cx="183" cy="204" r="4.5" fill="#0f172a" />
                      <circle cx="181" cy="202" r="1.5" fill="#ffffff" />

                      <ellipse cx="218" cy="204" rx="8" ry="6" fill="#ffffff" />
                      <circle cx="217" cy="204" r="4.5" fill="#0f172a" />
                      <circle cx="215" cy="202" r="1.5" fill="#ffffff" />
                    </>
                  )}

                  {/* Nose and Smile */}
                  <path d="M199,206 Q202,214 198,217" stroke="#0369a1" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <path d="M188,226 Q200,235 212,226" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />

                  {/* Kundal (Earrings) */}
                  <circle cx="154" cy="210" r="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
                  <circle cx="246" cy="210" r="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />

                  {/* Neck & Shoulders */}
                  <path d="M185,242 L185,265 L215,265 L215,242 Z" fill="url(#skinGrad)" />
                  <path d="M130,285 Q200,265 270,285 L280,380 Q200,400 120,380 Z" fill="#ea580c" opacity="0.95" />
                  <path d="M170,265 Q200,285 230,265 L225,320 Q200,340 175,320 Z" fill="#fef08a" />

                  {/* Golden Flute */}
                  <g className="animate-float" style={{ transformOrigin: '200px 300px' }}>
                    <rect x="90" y="295" width="220" height="14" rx="7" fill="url(#fluteGrad)" stroke="#78350f" strokeWidth="1.5" transform="rotate(-12 200 300)" />
                    <circle cx="150" cy="305" r="2.5" fill="#451a03" transform="rotate(-12 200 300)" />
                    <circle cx="170" cy="305" r="2.5" fill="#451a03" transform="rotate(-12 200 300)" />
                    <circle cx="190" cy="305" r="2.5" fill="#451a03" transform="rotate(-12 200 300)" />
                    <circle cx="210" cy="305" r="2.5" fill="#451a03" transform="rotate(-12 200 300)" />
                    <text x="310" y="270" fill="#e5a93b" fontSize="22" className="animate-pulse">♪</text>
                    <text x="330" y="250" fill="#ff6b35" fontSize="28" className="animate-float">♫</text>
                  </g>
                </svg>

                {/* Film Timecode HUD overlay on Card */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0a0908]/80 border border-[#f4efe6]/10 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
                    <span className="font-mono text-[11px] text-[#f4efe6]">FRAME 00:24 • LIVE</span>
                  </div>
                  <button
                    onClick={onOpenShowreel}
                    className="text-[11px] font-bold text-[#ff6b35] hover:text-[#e5a93b] flex items-center gap-1 uppercase tracking-wider"
                  >
                    <span>PLAY REEL</span>
                    <Play className="w-2.5 h-2.5 fill-current" />
                  </button>
                </div>
              </div>

              {/* Decorative Corner Film registration marks */}
              <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#ff6b35]/60" />
              <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#ff6b35]/60" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#ff6b35]/60" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#ff6b35]/60" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
