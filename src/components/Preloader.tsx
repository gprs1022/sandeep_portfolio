import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [frame, setFrame] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        return prev + 2;
      });

      setFrame((prev) => (prev % 24) + 1);
    }, 28);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#0a0908] text-[#f4efe6] overflow-hidden"
        >
          {/* Subtle background radial glow */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-[#ff6b35]/10 blur-[120px] pointer-events-none" />

          {/* Film Frame Counter Top Right */}
          <div className="absolute top-8 right-8 font-mono text-xs text-[#a89f91] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff6b35] animate-ping" />
            <span>REC [24 FPS] • FRAME {String(frame).padStart(2, '0')}</span>
          </div>

          {/* Studio Brand Mark */}
          <div className="relative text-center px-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#f4efe6]/10 bg-[#181614]/80 backdrop-blur-md mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#e5a93b]" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#a89f91] font-medium">
                Animation Studio & Creator
              </span>
            </motion.div>

            {/* Main Title Logo */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight font-serif-title"
              >
                TOON <span className="text-gradient-saffron">ACHARYA</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-sm tracking-[0.3em] uppercase text-[#a89f91] mt-3 font-sans"
            >
              SANDEEP SINGH • 2D ANIMATOR
            </motion.p>
          </div>

          {/* Loader bar and percentage */}
          <div className="w-64 sm:w-80 mt-12">
            <div className="flex justify-between items-center text-xs font-mono text-[#a89f91] mb-2">
              <span>LOADING FRAMES</span>
              <span>{progress}%</span>
            </div>
            <div className="h-[2px] w-full bg-[#1e1b18] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#ff6b35] to-[#e5a93b]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
