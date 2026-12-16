import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from '../BrandLogo';
import { useMotionConfig } from '../../hooks/useMotionConfig';

const BRAND_TITLE = "Yuvan's Andhra Kitchen";

const PARTICLES = [
  { id: 1, left: '12%', top: '22%', size: 4, delay: 0.1, dur: 2.2 },
  { id: 2, left: '24%', top: '70%', size: 5, delay: 0.3, dur: 2.5 },
  { id: 3, left: '38%', top: '18%', size: 3, delay: 0.2, dur: 2.0 },
  { id: 4, left: '62%', top: '16%', size: 5, delay: 0.15, dur: 2.4 },
  { id: 5, left: '76%', top: '28%', size: 4, delay: 0.4, dur: 2.1 },
  { id: 6, left: '84%', top: '65%', size: 6, delay: 0.1, dur: 2.6 },
  { id: 7, left: '18%', top: '48%', size: 3, delay: 0.35, dur: 2.3 },
  { id: 8, left: '68%', top: '76%', size: 4, delay: 0.25, dur: 2.2 },
  { id: 9, left: '48%', top: '82%', size: 4, delay: 0.2, dur: 2.4 },
  { id: 10, left: '90%', top: '42%', size: 3, delay: 0.3, dur: 2.0 },
];

export default function CinematicIntro({ onComplete }) {
  const { prefersReduced } = useMotionConfig();
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('yuvan_intro_seen');
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible || prefersReduced) {
      if (prefersReduced && visible) {
        setVisible(false);
        onComplete?.();
      }
      return;
    }

    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem('yuvan_intro_seen', '1');
      } catch {
        // Ignore storage errors
      }
      setVisible(false);
      onComplete?.();
    }, 1850);

    return () => clearTimeout(timer);
  }, [visible, prefersReduced, onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem('yuvan_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-maroon text-cream px-6"
          style={{
            backgroundImage:
              'radial-gradient(circle at center, rgba(139, 32, 37, 0.72) 0%, rgba(77, 16, 19, 0.95) 65%, #351B17 100%)',
          }}
        >
          {/* Floating Gold Particles */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 0, y: 16, scale: 0.6 }}
                animate={{
                  opacity: [0, 0.85, 0.3],
                  y: [-12, -36],
                  scale: [0.7, 1.15, 0.85],
                }}
                transition={{
                  duration: p.dur,
                  delay: p.delay,
                  ease: 'easeOut',
                }}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                }}
                className="absolute rounded-full bg-gold-light shadow-gold"
              />
            ))}
          </div>

          {/* Center Logo Scale */}
          <motion.div
            initial={{ scale: 0.45, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-full bg-gold/20 blur-2xl" />
            <BrandLogo size={108} className="relative drop-shadow-2xl" />
          </motion.div>

          {/* Letter-by-Letter Brand Title */}
          <h2
            aria-label={BRAND_TITLE}
            className="mt-6 font-display text-2xl sm:text-4xl font-bold tracking-wide text-cream text-center flex flex-wrap justify-center"
          >
            {BRAND_TITLE.split('').map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: 0.35 + idx * 0.028,
                  ease: 'easeOut',
                }}
                className={char === ' ' ? 'w-2.5' : 'inline-block'}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </h2>

          {/* Tagline Fade & Upward Movement */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.02, ease: 'easeOut' }}
            className="mt-2.5 text-xs sm:text-sm uppercase tracking-[0.28em] text-gold-light font-medium text-center"
          >
            Traditional Taste. Homemade Love.
          </motion.p>

          {/* Subtle Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="mt-8 text-[11px] uppercase tracking-[0.2em] text-cream/55 hover:text-gold-light transition-colors"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
