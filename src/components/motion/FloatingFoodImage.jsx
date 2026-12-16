import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useMotionConfig } from '../../hooks/useMotionConfig';
import GoldOrbit from './GoldOrbit';

/**
 * Floating circular food showcase with GoldOrbit, 3D mouse-perspective tilt (desktop),
 * and subtle floating curry leaves, red chillies & mustard seeds.
 */
export default function FloatingFoodImage({
  src = '/images/pickles/mango-avakaya.jpg',
  alt = 'Authentic Andhra Mango Avakaya Pickle',
}) {
  const containerRef = useRef(null);
  const { prefersReduced, enableComplexMotion } = useMotionConfig();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (!enableComplexMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 11,
      rotateY: px * 11,
    });
  };

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className="relative flex items-center justify-center w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] lg:w-[470px] lg:h-[470px] mx-auto select-none"
    >
      {/* Rotating Antique Gold Orbit */}
      <GoldOrbit
        sizeClass="w-full h-full"
        glowColor="rgba(223, 190, 126, 0.36)"
      />

      {/* Floating Dried Red Chilli (Top-Left) */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="absolute top-3 left-4 sm:top-6 sm:left-6 w-12 h-12 sm:w-14 sm:h-14 drop-shadow-lg pointer-events-none z-20"
        animate={prefersReduced ? {} : { y: [-6, 6, -6], rotate: [-8, 4, -8] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M16 14C20 10 24 12 24 16C24 28 34 42 50 48C53 49 52 53 48 53C30 51 14 36 14 18C14 16 15 15 16 14Z"
          fill="#A11D22"
          stroke="#DFBE7E"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path d="M16 14C14 10 11 9 8 10" stroke="#789948" strokeWidth="2.4" strokeLinecap="round" />
      </motion.svg>

      {/* Floating Curry Leaf Sprig (Top-Right) */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="absolute top-6 right-2 sm:top-8 sm:right-5 w-12 h-12 sm:w-14 sm:h-14 drop-shadow-lg pointer-events-none z-20"
        animate={prefersReduced ? {} : { y: [5, -7, 5], rotate: [6, -6, 6] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <path d="M14 50C26 36 38 22 50 12" stroke="#4D7730" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="26" cy="34" rx="7" ry="3.5" transform="rotate(-30 26 34)" fill="#5E8E3E" />
        <ellipse cx="36" cy="24" rx="7" ry="3.5" transform="rotate(-35 36 24)" fill="#6FA34B" />
        <ellipse cx="33" cy="37" rx="7" ry="3.5" transform="rotate(20 33 37)" fill="#4B752E" />
        <ellipse cx="43" cy="28" rx="6" ry="3" transform="rotate(18 43 28)" fill="#5E8E3E" />
      </motion.svg>

      {/* Floating Mustard Seeds & Gold Spice Dots (Bottom-Left) */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? {} : { y: [-5, 7, -5] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute bottom-8 left-4 sm:bottom-10 sm:left-8 flex gap-1.5 pointer-events-none z-20"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-gold-dark border border-gold-light/60 shadow" />
        <span className="w-2 h-2 rounded-full bg-brown border border-gold/50 mt-2 shadow" />
        <span className="w-3 h-3 rounded-full bg-gold border border-cream/50 shadow" />
      </motion.div>

      {/* Floating Circular Pickle Bowl with 3D Perspective */}
      <motion.div
        animate={{
          y: prefersReduced ? 0 : [-8, 8, -8],
          rotateX: enableComplexMotion ? tilt.rotateX : 0,
          rotateY: enableComplexMotion ? tilt.rotateY : 0,
        }}
        transition={{
          y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
          rotateX: { type: 'spring', stiffness: 180, damping: 20 },
          rotateY: { type: 'spring', stiffness: 180, damping: 20 },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative z-10 w-[230px] h-[230px] sm:w-[320px] sm:h-[320px] lg:w-[360px] lg:h-[360px] rounded-full p-2.5 bg-gradient-to-br from-gold-light via-gold to-gold-dark shadow-[0_28px_70px_-14px_rgba(0,0,0,0.65)]"
      >
        <div className="w-full h-full rounded-full overflow-hidden border-4 border-maroon-dark bg-brown relative">
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-gold/40 pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
}
