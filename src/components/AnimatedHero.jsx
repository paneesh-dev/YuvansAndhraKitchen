import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import FloatingFoodImage from './motion/FloatingFoodImage';
import MagneticButton from './motion/MagneticButton';
import OrnamentalDivider from './OrnamentalDivider';
import {
  CoconutTreeSvg,
  DravidianTempleGopuramSvg,
  VillageHutSvg,
} from './village/VillageScenery';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { PRODUCTS, formatINR } from '../data/products';

const HEADLINE_WORDS = ['A', 'Taste', 'of', 'Andhra,', 'Made', 'with', 'Love.'];
const SIGNATURE_AVAKAYA_PRICE = PRODUCTS.find((p) => p.id === 'mango-avakaya')?.prices?.['250g'];

export default function AnimatedHero() {
  const { prefersReduced } = useMotionConfig();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const templeParallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);
  const palmParallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 32]);
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 20]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen pt-24 pb-20 flex items-center overflow-hidden bg-andhra-pattern text-cream border-b-2 border-gold/60"
    >
      {/* Atmospheric Warm Golden & Maroon Village Sky Layer */}
      <motion.div
        style={{ y: bgParallaxY }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <img
          src="/images/hero-andhra-feast.jpg"
          alt=""
          className="w-full h-full object-cover opacity-18 scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 76% 42%, rgba(238, 219, 180, 0.24) 0%, rgba(196, 154, 80, 0.14) 24%, rgba(112, 28, 32, 0.88) 54%, rgba(53, 27, 23, 0.96) 100%)',
          }}
        />
        {/* Warm golden village horizon mist */}
        <div
          className="absolute inset-x-0 bottom-0 h-44 sm:h-56"
          style={{
            background:
              'linear-gradient(to top, rgba(196, 154, 80, 0.22) 0%, rgba(112, 28, 32, 0.08) 65%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Traditional Andhra Village Scenery: Left Coconut Trees & Konaseema Hut */}
      <motion.div
        style={{ y: palmParallaxY }}
        initial={prefersReduced ? false : { opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-2 left-0 z-[2] pointer-events-none select-none flex items-end opacity-55 sm:opacity-75 lg:opacity-85"
        aria-hidden="true"
      >
        <div className="relative h-44 sm:h-64 md:h-80 lg:h-[370px] -ml-6 sm:-ml-4">
          <CoconutTreeSvg className="drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]" />
        </div>
        <div className="hidden sm:block w-28 md:w-36 lg:w-44 -ml-14 mb-1 opacity-85">
          <VillageHutSvg />
        </div>
        {/* Subtle distant flying birds */}
        <svg
          viewBox="0 0 60 28"
          className="hidden md:block w-12 h-6 mb-52 -ml-10 text-gold-pale/70"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M4 12 Q10 6 16 12 Q22 6 28 12" strokeLinecap="round" />
          <path d="M32 20 Q37 15 42 20 Q47 15 52 20" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* Traditional Andhra Village Scenery: Right Dravidian Temple Gopuram & Coconut Palm */}
      <motion.div
        style={{ y: templeParallaxY }}
        initial={prefersReduced ? false : { opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-2 right-0 z-[2] pointer-events-none select-none flex items-end justify-end"
        aria-hidden="true"
      >
        {/* Subtle entrance lighting aura behind temple */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.35, 0.6, 0.35], scale: [0.97, 1.03, 0.97] }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-6 sm:right-14 bottom-4 w-44 h-44 sm:w-72 sm:h-72 rounded-full bg-gold-light/20 blur-3xl"
        />

        <div className="relative h-48 sm:h-72 md:h-80 lg:h-[365px] -mr-8 sm:-mr-4 md:mr-2 opacity-45 sm:opacity-70 lg:opacity-85">
          <DravidianTempleGopuramSvg className="h-full w-auto drop-shadow-[0_14px_26px_rgba(30,12,10,0.55)]" />
        </div>

        <div className="relative h-40 sm:h-60 md:h-72 lg:h-[330px] -ml-14 sm:-ml-16 -mr-6 sm:-mr-4 opacity-55 sm:opacity-75 lg:opacity-85">
          <CoconutTreeSvg mirror className="drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]" />
        </div>
      </motion.div>

      {/* Soft readability scrim on smaller screens so village art stays decorative */}
      <div
        className="absolute inset-0 z-[3] lg:hidden pointer-events-none bg-gradient-to-b from-maroon-dark/55 via-maroon/40 to-maroon-dark/65"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Word-by-Word Typography & Magnetic CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/55 bg-maroon-dark/75 backdrop-blur-sm text-gold-light text-[11px] sm:text-xs font-bold tracking-[0.24em] uppercase mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-light" />
              Authentic Andhra Flavours
            </motion.div>

            {/* Word-by-Word Animated Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold text-cream leading-[1.12] tracking-tight">
              {HEADLINE_WORDS.map((word, idx) => {
                const isAccent = idx >= 4; // "Made with Love."
                return (
                  <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] pb-1">
                    <motion.span
                      initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.2 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block ${
                        isAccent ? 'text-gold-light italic font-semibold' : ''
                      }`}
                    >
                      {word}
                    </motion.span>
                  </span>
                );
              })}
            </h1>

            {/* Smooth Upward Description Reveal */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.68, ease: 'easeOut' }}
              className="mt-5 text-base sm:text-lg text-cream/90 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Experience the authentic flavours of Andhra Pradesh with our traditional homemade
              pickles and freshly prepared podis.
            </motion.p>

            {/* Secondary Tagline Highlight */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.8 }}
              className="mt-3 font-serif italic text-lg text-gold-pale"
            >
              Hot Rice + Ghee + Our Podi = Heaven!
            </motion.p>

            {/* Staggered Magnetic CTA Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.92 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <MagneticButton>
                <Link
                  to="/catalog?category=pickles"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-gold to-gold-light text-brown font-bold text-sm sm:text-base shadow-gold hover:brightness-105 active:scale-[0.98] transition-all"
                >
                  Explore Pickles
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  to="/catalog?category=podis"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-gold/75 bg-maroon-dark/55 text-cream font-semibold text-sm sm:text-base hover:bg-gold/15 hover:border-gold-light transition-all"
                >
                  Shop Podis
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Trust Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.08 }}
              className="mt-10 pt-6 border-t border-gold/25 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-medium tracking-wider uppercase text-gold-pale/90"
            >
              <span>Authentic Recipes</span>
              <span className="text-gold">&bull;</span>
              <span>Homemade Goodness</span>
              <span className="text-gold">&bull;</span>
              <span>Traditional Flavours</span>
            </motion.div>
          </div>

          {/* Right Column: Floating Mango Avakaya Bowl + Gold Orbit */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-center justify-center relative"
          >
            <FloatingFoodImage
              src="/images/pickles/mango-avakaya.jpg"
              alt="Authentic Homemade Andhra Mango Avakaya Pickle Bowl"
            />
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brown/75 border border-gold/40 text-xs text-gold-light font-medium backdrop-blur-sm">
              <span>Signature Avakaya &bull; From {formatINR(SIGNATURE_AVAKAYA_PRICE)}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Ornamental Transition */}
      <div className="absolute bottom-6 inset-x-0 z-10 flex justify-center pointer-events-none">
        <OrnamentalDivider light />
      </div>
      <div className="andhra-floral-strip absolute bottom-0 inset-x-0 z-10 pointer-events-none" aria-hidden="true" />
    </section>
  );
}
