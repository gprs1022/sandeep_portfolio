import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export interface CursorState {
  label: string;
  variant: 'default' | 'hover' | 'project' | 'reel' | 'drag';
}

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState<CursorState>({
    label: '',
    variant: 'default'
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if device supports fine hover pointer
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const handleCursorChange = (e: CustomEvent<CursorState>) => {
      if (e.detail) {
        setCursorState(e.detail);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('custom-cursor-state' as any, handleCursorChange as any);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('custom-cursor-state' as any, handleCursorChange as any);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  const isExpanded = Boolean(cursorState.label);

  return (
    <>
      {/* Outer follow ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:flex items-center justify-center rounded-full border border-[#ff6b35]/60 bg-[#ff6b35]/10 backdrop-blur-[2px] transition-colors"
        animate={{
          x: mousePosition.x - (isExpanded ? 45 : 18),
          y: mousePosition.y - (isExpanded ? 45 : 18),
          width: isExpanded ? 90 : 36,
          height: isExpanded ? 90 : 36,
          scale: cursorState.variant === 'hover' ? 1.2 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 300,
          mass: 0.5
        }}
      >
        {cursorState.label && (
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#f4efe6] text-center px-1 font-sans select-none animate-pulse">
            {cursorState.label}
          </span>
        )}
      </motion.div>

      {/* Center sharp dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000] hidden md:block rounded-full bg-[#ff6b35]"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          width: isExpanded ? 0 : 6,
          height: isExpanded ? 0 : 6,
          opacity: isExpanded ? 0 : 1
        }}
        transition={{
          type: 'spring',
          damping: 40,
          stiffness: 600
        }}
      />
    </>
  );
};

// Utility function to dispatch cursor state
export const setCursorLabel = (label: string, variant: CursorState['variant'] = 'hover') => {
  if (typeof window !== 'undefined') {
    const event = new CustomEvent('custom-cursor-state', {
      detail: { label, variant }
    });
    window.dispatchEvent(event);
  }
};

export const resetCursor = () => {
  if (typeof window !== 'undefined') {
    const event = new CustomEvent('custom-cursor-state', {
      detail: { label: '', variant: 'default' }
    });
    window.dispatchEvent(event);
  }
};
