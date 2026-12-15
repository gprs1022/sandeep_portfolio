import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, ArrowDown, Sparkles, MonitorPlay } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

interface HeroProps {
  onOpenShowreel: () => void;
  onExploreClick?: () => void;
}

const HERO_SHOWCASE_SLIDES = [
  {
    id: 'profile',
    label: 'SANDEEP SINGH • ANIMATOR',
    caption: 'Senior 2D Animator @ Veyomint • Creator',
    image: '/images/sandeep-profile.jpg',
    type: 'portrait' as const,
  },
  {
    id: 'scary-crow',
    label: 'SCARY CROW • 464K+ VIEWS',
    caption: 'Kaala Chakra & Chalawa • @ScaryCrow-v8v',
    image: '/images/projects/scary-kaala-chakra.png',
    type: 'landscape' as const,
  },
  {
    id: 'story',
    label: 'TOON ACHARYA • STORY ART',
    caption: 'विधि का विधान • Hindi Moral Story',
    image: '/images/projects/vidhi-ka-vidhan.png',
    type: 'landscape' as const,
  },
  {
    id: 'character',
    label: '4-POSE MODEL SHEET',
    caption: 'Acharya Rishi • Multi-Pose Rig Sheet',
    image: '/images/characters/char-sadhu-4pose.png',
    type: 'sheet' as const,
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenShowreel, onExploreClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [activeSlide, setActiveSlide] = useState(0);

  // Scroll parallax
  const { scrollY } = useScroll();
  const yParallaxText = useTransform(scrollY, [0, 600], [0, 80]);
  const yParallaxArt = useTransform(scrollY, [0, 600], [0, -50]);

  // Auto-cycle hero showcase
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SHOWCASE_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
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

  // Mouse Parallax for hero monitor
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    setMouseOffset({ x, y });
  };

  const currentSlide = HERO_SHOWCASE_SLIDES[activeSlide];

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

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center min-h-[75vh]">
        {/* Left: Editorial Copy & CTAs */}
        <motion.div
          style={{ y: yParallaxText }}
          className="lg:col-span-6 flex flex-col items-start justify-center space-y-6 sm:space-y-8"
        >
          {/* Eyebrow badge with Profile Avatar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 pl-1.5 pr-4 py-1.5 rounded-full bg-[#181614]/90 border border-[#f4efe6]/12 shadow-md backdrop-blur-md"
          >
            <img
              src={PERSONAL_INFO.portraitImage}
              alt="Sandeep Singh"
              className="w-7 h-7 rounded-full object-cover object-top border border-[#ff6b35]/60"
            />
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#a89f91] font-sans">
              SENIOR 2D ANIMATOR @ VEYOMINT • @TOONACHARYA • @SCARYCROW
            </span>
          </motion.div>

          {/* Master Headline */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl xl:text-7xl font-bold font-serif-title tracking-tight leading-[1.08] text-[#f4efe6]"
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
            className="text-base sm:text-lg text-[#a89f91] max-w-xl font-sans leading-relaxed font-normal"
          >
            I'm <span className="text-[#f4efe6] font-semibold">Sandeep Singh</span> — Senior 2D Animator at <span className="text-[#f4efe6]">Veyomint</span> in Noida, and creator of <span className="text-[#e5a93b]">Toon Acharya</span> & <span className="text-[#ff6b35]">Scary Crow</span>, bringing Indian moral, mythological, and horror stories to life.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2"
          >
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
              <span>WATCH CHALAWA (456K+)</span>
            </button>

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

          {/* Real Combined HUD Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="grid grid-cols-3 gap-6 pt-4 border-t border-[#f4efe6]/08 w-full max-w-lg"
          >
            <div>
              <div className="text-2xl sm:text-3xl font-serif-title font-bold text-[#f4efe6]">
                {PERSONAL_INFO.stats.totalViews} <span className="text-[#ff6b35] text-xs font-sans">VIEWS</span>
              </div>
              <div className="text-[11px] text-[#a89f91] uppercase tracking-wider mt-0.5">2 YouTube Channels</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif-title font-bold text-[#f4efe6]">
                {PERSONAL_INFO.stats.totalVideos} <span className="text-[#e5a93b] text-xs font-sans">VIDS</span>
              </div>
              <div className="text-[11px] text-[#a89f91] uppercase tracking-wider mt-0.5">{PERSONAL_INFO.stats.totalSubscribers} Subscribers</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif-title font-bold text-[#f4efe6]">
                24 <span className="text-[#ff6b35] text-xs font-sans">FPS</span>
              </div>
              <div className="text-[11px] text-[#a89f91] uppercase tracking-wider mt-0.5">Adobe Animate CC</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: 16:9 Studio Monitor Showcase (Properly Framed, Zero Cropping!) */}
        <motion.div
          style={{ y: yParallaxArt }}
          className="lg:col-span-6 relative flex items-center justify-center"
        >
          <div
            className="relative w-full rounded-3xl p-1.5 bg-gradient-to-b from-[#ff6b35]/35 via-[#e5a93b]/15 to-transparent shadow-2xl backdrop-blur-sm"
            style={{
              transform: `perspective(1200px) rotateY(${mouseOffset.x * 8}deg) rotateX(${-mouseOffset.y * 8}deg)`,
              transition: 'transform 0.15s ease-out',
            }}
          >
            <div className="relative w-full rounded-[22px] bg-[#121110] border border-[#f4efe6]/10 overflow-hidden p-4 sm:p-5 space-y-4">
              {/* Top Studio Header Bar */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a0908] border border-[#f4efe6]/10">
                  <Sparkles className="w-3 h-3 text-[#ff6b35]" />
                  <span className="text-[10px] font-mono text-[#f4efe6] font-bold">
                    {currentSlide.label}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#a89f91]">
                  <MonitorPlay className="w-3.5 h-3.5 text-[#e5a93b]" />
                  <span>16:9 MASTER VIEWPORT</span>
                </div>
              </div>

              {/* Exact 16:9 Thumbnail Viewport with object-contain so 100% of thumbnail is visible */}
              <div
                className={`relative aspect-video w-full rounded-2xl overflow-hidden border border-[#f4efe6]/10 flex items-center justify-center ${
                  currentSlide.type === 'sheet'
                    ? 'bg-gradient-to-b from-[#f8f5ef] to-[#e6dfd2] p-2'
                    : currentSlide.type === 'portrait'
                    ? 'bg-gradient-to-br from-[#1b1714] via-[#12100e] to-[#0a0908] p-2'
                    : 'bg-[#0a0908]'
                }`}
              >
                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.caption}
                  className={`w-full h-full object-contain transition-all duration-500 ${
                    currentSlide.type === 'portrait' ? 'rounded-xl' : ''
                  }`}
                />
              </div>

              {/* Thumbnail Selector Strip (16:9 mini-frames) */}
              <div className="grid grid-cols-4 gap-2.5">
                {HERO_SHOWCASE_SLIDES.map((slide, idx) => {
                  const isActive = activeSlide === idx;
                  return (
                    <button
                      key={slide.id}
                      onClick={() => {
                        soundManager.playClick();
                        setActiveSlide(idx);
                      }}
                      className={`group relative aspect-video rounded-lg overflow-hidden border transition-all ${
                        slide.type === 'sheet' ? 'bg-[#f4efe6]' : 'bg-[#0a0908]'
                      } ${
                        isActive
                          ? 'border-[#ff6b35] ring-2 ring-[#ff6b35]/40 scale-[1.02]'
                          : 'border-[#f4efe6]/10 opacity-65 hover:opacity-100'
                      }`}
                      aria-label={`Preview ${slide.label}`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.label}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Film Timecode HUD Footer */}
              <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#f4efe6]/08">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping flex-shrink-0" />
                  <span className="font-mono text-[11px] text-[#f4efe6] truncate">
                    {currentSlide.caption}
                  </span>
                </div>
                <button
                  onClick={onOpenShowreel}
                  className="text-[11px] font-bold text-[#ff6b35] hover:text-[#e5a93b] flex items-center gap-1 uppercase tracking-wider flex-shrink-0 ml-2"
                >
                  <span>PLAY FILM</span>
                  <Play className="w-2.5 h-2.5 fill-current" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
