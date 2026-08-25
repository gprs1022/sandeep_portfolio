import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Volume2, Film, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/audioEffects';

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl?: string;
  title?: string;
}

export const ShowreelModal: React.FC<ShowreelModalProps> = ({
  isOpen,
  onClose,
  videoUrl = 'https://www.youtube-nocookie.com/embed/DXre1qcAF3C?autoplay=1&mute=0',
  title = '2D Animation Showreel • Sandeep Singh (Toon Acharya)'
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop with dark blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="absolute inset-0 bg-[#0a0908]/90 backdrop-blur-xl cursor-pointer"
          />

          {/* Ambient Glow */}
          <div className="absolute w-[600px] h-[400px] bg-[#ff6b35]/15 blur-[140px] pointer-events-none rounded-full" />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl bg-[#121110] border border-[#f4efe6]/10 rounded-2xl overflow-hidden shadow-2xl z-10"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#f4efe6]/10 bg-[#181614]/90">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#ff6b35]/20 flex items-center justify-center text-[#ff6b35]">
                  <Film className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#f4efe6] tracking-wide">
                    {title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[#a89f91]">
                    <span>24 FPS MASTER</span>
                    <span>•</span>
                    <span className="text-[#e5a93b] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> 2D Handcrafted Frames
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  soundManager.playClick();
                  onClose();
                }}
                className="w-9 h-9 rounded-full bg-[#24211e] hover:bg-[#ff6b35] text-[#f4efe6] flex items-center justify-center transition-colors group"
                aria-label="Close Showreel"
              >
                <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
              </button>
            </div>

            {/* Video Viewport */}
            <div className="relative aspect-video w-full bg-[#080706] overflow-hidden flex items-center justify-center">
              <iframe
                src={videoUrl}
                title={title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* Player Details Footer */}
            <div className="px-6 py-3 bg-[#181614] border-t border-[#f4efe6]/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#a89f91]">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <Play className="w-3 h-3 text-[#ff6b35]" /> Full HD Playback
                </span>
                <span className="flex items-center gap-1.5">
                  <Volume2 className="w-3 h-3 text-[#e5a93b]" /> Stereo Audio
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#24211e] text-[#f4efe6] text-[11px]">
                  ESC to close
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
