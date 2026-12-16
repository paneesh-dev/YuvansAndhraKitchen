import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import FloatingFoodImage from './motion/FloatingFoodImage';
import MagneticButton from './motion/MagneticButton';
import OrnamentalDivider from './OrnamentalDivider';
import { useMotionConfig } from '../hooks/useMotionConfig';

const HEADLINE_WORDS = ['A', 'Taste', 'of', 'Andhra,', 'Made', 'with', 'Love.'];

export default function AnimatedHero() {
  const { prefersReduced } = useMotionConfig();

  return (
    <section className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden bg-andhra-pattern text-cream">
      {/* Atmospheric Layered Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/images/hero-andhra-feast.jpg"
          alt=""
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 74% 48%, rgba(196, 154, 80, 0.16) 0%, rgba(112, 28, 32, 0.90) 45%, rgba(53, 27, 23, 0.96) 100%)',
          }}
        />
      </div>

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
              <span>Signature Avakaya &bull; From ₹225</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Ornamental Transition */}
      <div className="absolute bottom-3 inset-x-0 z-10 flex justify-center pointer-events-none">
        <OrnamentalDivider light />
      </div>
    </section>
  );
}
