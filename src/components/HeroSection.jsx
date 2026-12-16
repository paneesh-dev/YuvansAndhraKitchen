import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import OrnamentalDivider from './OrnamentalDivider';

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden bg-andhra-pattern text-cream">
      {/* Background Hero Photograph with Subtle Motion & Maroon Gradient Vignette */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.img
          src="/images/hero-andhra-feast.jpg"
          alt="Hot steamed rice with melted ghee, Andhra Mango Avakaya Pickle, and traditional Podi"
          initial={{ scale: 1.08, opacity: 0.7 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="w-full h-full object-cover object-right md:object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(77,16,19,0.96) 0%, rgba(112,28,32,0.88) 44%, rgba(112,28,32,0.45) 75%, rgba(53,27,23,0.55) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(77,16,19,0.35) 0%, transparent 25%, rgba(53,27,23,0.75) 100%)',
          }}
        />
      </div>

      {/* Decorative Floating Spice & Ornamental Accents */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute top-14 right-14 w-16 h-16 rounded-full border border-gold/35 bg-maroon-dark/50 backdrop-blur-sm items-center justify-center shadow-gold"
      >
        <Flame className="w-6 h-6 text-gold-light" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="hidden lg:block absolute bottom-20 right-12 px-4 py-2 rounded-full border border-gold/40 bg-maroon-dark/75 backdrop-blur-md text-xs tracking-wider uppercase text-gold-pale shadow-heritage"
      >
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-gold-light" />
          Small-Batch Homemade • Bengaluru
        </span>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold/55 bg-maroon-dark/70 backdrop-blur-sm text-gold-light text-xs sm:text-sm font-medium tracking-wider uppercase mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-gold-light" />
            Hot Rice + Ghee + Our Podi = Heaven!
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-cream leading-[1.12] tracking-tight"
          >
            A Taste of Andhra,{' '}
            <span className="text-gold-light italic font-semibold">Made with Love.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 text-base sm:text-lg text-cream/90 leading-relaxed max-w-xl"
          >
            Experience the authentic flavours of Andhra Pradesh with our traditional homemade
            pickles and freshly prepared podis.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/catalog?category=pickles"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-gold to-gold-light text-brown font-bold text-sm sm:text-base shadow-gold hover:brightness-105 active:scale-[0.98] transition-all"
            >
              Explore Our Pickles
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/catalog?category=podis"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-gold/75 bg-maroon-dark/45 text-cream font-semibold text-sm sm:text-base hover:bg-gold/15 hover:border-gold-light transition-all"
            >
              Discover Our Podis
            </Link>
          </motion.div>

          {/* Trust Ribbon */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 pt-6 border-t border-gold/30 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium tracking-wider uppercase text-gold-pale/95"
          >
            <span>Authentic Recipes</span>
            <span className="text-gold">•</span>
            <span>Homemade Goodness</span>
            <span className="text-gold">•</span>
            <span>Traditional Flavours</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gold Ornamental Border */}
      <div className="absolute bottom-0 inset-x-0 z-10 py-2 bg-gradient-to-t from-maroon-dark/90 to-transparent flex justify-center">
        <OrnamentalDivider light />
      </div>
    </section>
  );
}
