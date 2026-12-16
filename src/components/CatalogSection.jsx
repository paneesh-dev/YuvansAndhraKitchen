import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Flame, ShieldCheck, Sparkles } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import OrnamentalDivider from './OrnamentalDivider';
import AnimatedProductCard from './AnimatedProductCard';
import InfiniteMarquee from './motion/InfiniteMarquee';
import ScrollReveal from './motion/ScrollReveal';
import MagneticButton from './motion/MagneticButton';
import { useMotionConfig } from '../hooks/useMotionConfig';

export default function CatalogSection() {
  const pickles = PRODUCTS.filter((p) => p.category === 'pickles');
  const podis = PRODUCTS.filter((p) => p.category === 'podis');
  const nonVeg = PRODUCTS.filter((p) => p.category === 'non-veg');
  const { prefersReduced } = useMotionConfig();

  return (
    <>
      {/* =====================================================================
          COLLECTION A: PICKLE COLLECTION — "From Our Kitchen to Your Plate"
         ===================================================================== */}
      <section
        id="pickles"
        className="relative py-20 sm:py-24 bg-parchment border-b border-gold/30 overflow-hidden"
      >
        {/* Decorative Gold Side Ornaments Entering on Scroll */}
        <ScrollReveal
          from="left"
          className="hidden xl:block absolute top-16 left-4 w-20 h-20 border-t-2 border-l-2 border-gold/45 rounded-tl-3xl pointer-events-none"
        />
        <ScrollReveal
          from="right"
          className="hidden xl:block absolute top-16 right-4 w-20 h-20 border-t-2 border-r-2 border-gold/45 rounded-tr-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal from="bottom" className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-4 py-1 rounded-full bg-maroon text-gold-light text-xs font-bold uppercase tracking-[0.2em] border border-gold/50 mb-4">
              Collection A &bull; Homemade Veg Pickles
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon">
              From Our Kitchen to Your Plate
            </h2>
            <p className="mt-3 text-brown-muted text-base sm:text-lg">
              Twelve timeless regional classics — sun-cured with Guntur chillies, roasted mustard,
              and cold-pressed gingelly oil in traditional ceramic jars.
            </p>
            <OrnamentalDivider className="mt-6" />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {pickles.map((product, idx) => (
              <AnimatedProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <MagneticButton>
              <Link
                to="/catalog?category=pickles"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-maroon text-maroon font-bold text-sm hover:bg-maroon hover:text-cream transition-all"
              >
                Filter &amp; Explore All Pickles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* =====================================================================
          INFINITE HERITAGE MARQUEE BANNER
         ===================================================================== */}
      <InfiniteMarquee />

      {/* =====================================================================
          COLLECTION B: PODI COLLECTION — "The Magic of Traditional Andhra Podis"
         ===================================================================== */}
      <section
        id="podis"
        className="relative py-20 sm:py-24 bg-cream-light border-b border-gold/30 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal from="bottom" className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gold/25 text-maroon text-xs font-bold uppercase tracking-[0.2em] border border-gold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Collection B &bull; Slow-Roasted Spice Powders
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon">
              The Magic of Traditional Andhra Podis
            </h2>
            <p className="mt-3 font-serif italic text-xl text-burgundy font-semibold">
              &ldquo;Hot Rice + Ghee + Our Podi = Heaven!&rdquo;
            </p>
            <p className="mt-2 text-brown-muted text-base">
              Coarsely stone-ground lentil, peanut, curry leaf, garlic, sesame, and coastal dried
              prawns podis crafted for daily comfort.
            </p>
            <OrnamentalDivider className="mt-6" />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {podis.map((product, idx) => (
              <AnimatedProductCard
                key={product.id}
                product={product}
                index={idx}
                showParticles
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <MagneticButton>
              <Link
                to="/catalog?category=podis"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-maroon text-maroon font-bold text-sm hover:bg-maroon hover:text-cream transition-all"
              >
                Explore All Podis
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* =====================================================================
          COLLECTION C: NON-VEG SPECIAL PICKLES (Dramatic Burgundy Showcase)
         ===================================================================== */}
      <section
        id="non-veg"
        className="relative py-24 bg-dark-heritage text-cream overflow-hidden border-y-4 border-gold/65"
      >
        {/* Dramatic Radial Spotlight Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(139, 32, 37, 0.52) 0%, rgba(77, 16, 19, 0.35) 45%, transparent 75%)',
          }}
        />

        {/* Decorative Gold Corner Flourishes Entering from Sides */}
        <ScrollReveal
          from="left"
          className="hidden md:block absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-gold/55 rounded-tl-2xl pointer-events-none"
        />
        <ScrollReveal
          from="right"
          className="hidden md:block absolute top-6 right-6 w-24 h-24 border-t-2 border-r-2 border-gold/55 rounded-tr-2xl pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal from="bottom" className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-cream text-maroon text-xs font-bold uppercase tracking-[0.2em] border-2 border-gold shadow-gold mb-5">
              <Flame className="w-3.5 h-3.5 text-burgundy" />
              Konaseema Tastes &bull; Non-Veg Special Pickles
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream">
              Non-Veg Special Pickles
            </h2>

            <p className="mt-4 text-gold-light font-serif text-lg sm:text-xl tracking-wide">
              Fiery Andhra Spice &bull; Tender Meat &bull; Homemade Masala
            </p>
            <OrnamentalDivider light className="mt-5" />
          </ScrollReveal>

          {/* Featured 4 Dramatic Spotlight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {nonVeg
              .filter((p) =>
                [
                  'mutton-boneless-pickle',
                  'chicken-boneless-pickle',
                  'fish-pickle',
                  'prawns-pickle',
                ].includes(p.id)
              )
              .map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 28, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="group relative rounded-3xl overflow-hidden border-2 border-gold/65 bg-maroon-dark/90 shadow-2xl"
                >
                  <Link to={`/product/${product.slug}`} className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="sm:col-span-6 relative aspect-[4/3] sm:aspect-auto overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-maroon-dark/65 hidden sm:block" />
                    </div>

                    <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                      <div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold/20 border border-gold/60 text-[11px] font-bold uppercase tracking-wider text-gold-light">
                          <Flame className="w-3 h-3" /> {product.spiceLevel}
                        </span>
                        <h3 className="mt-3 font-display text-2xl font-bold text-cream group-hover:text-gold-light transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold-pale/80 mt-0.5">
                          {product.teluguName}
                        </p>
                        <p className="mt-3 text-xs sm:text-sm text-cream/80 leading-relaxed line-clamp-3">
                          {product.shortDescription}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-gold/30 flex items-center justify-between">
                        <div>
                          <span className="block text-[10px] uppercase tracking-widest text-gold-pale/70">
                            250g / 500g / 1kg
                          </span>
                          <span className="font-display text-xl font-bold text-gold-light">
                            From {formatINR(product.prices['250g'])}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-cream group-hover:text-gold-light">
                          Order <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>

          {/* All Non-Veg Varieties Grid (Including Bone, Boneless & Gongura Chicken) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nonVeg.map((product, idx) => (
              <AnimatedProductCard
                key={product.id}
                product={product}
                darkTheme
                index={idx}
              />
            ))}
          </div>

          {/* Authentic Promise Strip */}
          <ScrollReveal from="bottom" className="mt-14 max-w-4xl mx-auto">
            <div className="rounded-2xl bg-cream text-brown border-2 border-gold px-6 py-4 shadow-heritage">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-semibold">
                <span className="inline-flex items-center gap-2 text-maroon">
                  <Flame className="w-4 h-4 text-gold-dark" />
                  Made Fresh on Your Order
                </span>
                <span className="inline-flex items-center gap-2 text-maroon">
                  <Clock className="w-4 h-4 text-gold-dark" />
                  Delivered Within 2 Days
                </span>
                <span className="inline-flex items-center gap-2 text-maroon">
                  <ShieldCheck className="w-4 h-4 text-gold-dark" />
                  100% Homemade &bull; No Preservatives
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
