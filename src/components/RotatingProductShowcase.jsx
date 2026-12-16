import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Flame, ShoppingBag, Sparkles } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import { useMotionConfig } from '../hooks/useMotionConfig';
import GoldOrbit from './motion/GoldOrbit';
import MagneticButton from './motion/MagneticButton';
import ScrollReveal from './motion/ScrollReveal';
import DietaryBadge from './DietaryBadge';

const SHOWCASE_CONFIG = [
  {
    id: 'mango-avakaya',
    label: 'Mango Avakaya Pickle',
    glow: 'rgba(214, 92, 45, 0.36)',
    tagline: 'Sun-Cured Raw Mangoes & Cold-Pressed Sesame Oil',
  },
  {
    id: 'gongura-pickle',
    label: 'Gongura Pickle',
    glow: 'rgba(130, 168, 74, 0.34)',
    tagline: 'Tangy Red-Stemmed Sorrel & Roasted Garlic',
  },
  {
    id: 'chicken-boneless-pickle',
    label: 'Chicken Pickle',
    glow: 'rgba(196, 94, 52, 0.38)',
    tagline: 'Konaseema Tender Boneless Bites in Fiery Masala',
  },
  {
    id: 'mutton-boneless-pickle',
    label: 'Mutton Pickle',
    glow: 'rgba(166, 58, 42, 0.40)',
    tagline: 'Slow-Fried Boneless Mutton • Made Fresh on Order',
  },
  {
    id: 'kandi-podi',
    label: 'Kandi Podi',
    glow: 'rgba(223, 178, 86, 0.40)',
    tagline: 'Hot Rice + Ghee + Kandi Podi = Pure Heaven',
  },
  {
    id: 'palli-podi',
    label: 'Peanut Podi',
    glow: 'rgba(209, 146, 78, 0.38)',
    tagline: 'Dry-Roasted Crunchy Peanuts, Garlic & Curry Leaves',
  },
];

export default function RotatingProductShowcase() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const { addToCart } = useCart();
  const { prefersReduced } = useMotionConfig();

  const items = SHOWCASE_CONFIG.map((cfg) => ({
    ...cfg,
    product: PRODUCTS.find((p) => p.id === cfg.id),
  })).filter((entry) => entry.product);

  const active = items[index];
  const product = active.product;

  const paginate = (dir) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + items.length) % items.length);
  };

  const jumpTo = (nextIdx) => {
    if (nextIdx === index) return;
    setDirection(nextIdx > index ? 1 : -1);
    setIndex(nextIdx);
  };

  return (
    <section className="relative py-20 sm:py-24 overflow-hidden bg-dark-heritage text-cream border-t border-gold/30">
      {/* Dynamic Product-Aware Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 35% 55%, ${active.glow} 0%, transparent 58%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal from="bottom" className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-maroon border border-gold/55 text-gold-light text-xs font-bold uppercase tracking-[0.22em] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Signature Carousel
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream">
            Chef&apos;s Spotlight Selections
          </h2>
          <p className="mt-3 text-cream/80 text-sm sm:text-base">
            Rotate through our most loved Andhra pickles and podis crafted in small batches.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Circular Rotating Platter */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-[290px] h-[290px] sm:w-[390px] sm:h-[390px] flex items-center justify-center">
              <GoldOrbit sizeClass="w-full h-full" glowColor={active.glow} />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={product.id}
                  custom={direction}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.8,
                          rotate: direction * 24,
                        }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                  }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.82,
                          rotate: direction * -24,
                        }
                  }
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 w-[225px] h-[225px] sm:w-[305px] sm:h-[305px] rounded-full p-2.5 bg-gradient-to-br from-gold-light via-gold to-gold-dark shadow-[0_24px_65px_-12px_rgba(0,0,0,0.7)]"
                >
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-maroon-dark bg-brown">
                    <img
                      src={product.image}
                      alt={active.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous featured product"
                className="w-11 h-11 rounded-full border border-gold/60 bg-maroon/70 text-cream hover:bg-gold hover:text-brown transition-all flex items-center justify-center shadow"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    aria-label={`Show ${item.label}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === index
                        ? 'w-8 bg-gold-light'
                        : 'w-2.5 bg-cream/30 hover:bg-cream/60'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next featured product"
                className="w-11 h-11 rounded-full border border-gold/60 bg-maroon/70 text-cream hover:bg-gold hover:text-brown transition-all flex items-center justify-center shadow"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right: Animated Product Details */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="rounded-3xl bg-maroon/45 backdrop-blur-md border border-gold/45 p-7 sm:p-9 shadow-heritage"
              >
                <div className="flex items-center gap-2.5 flex-wrap mb-4">
                  <DietaryBadge isVeg={product.isVeg} />
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brown/70 border border-gold/40 text-xs text-gold-light font-semibold">
                    <Flame className="w-3.5 h-3.5" /> {product.spiceLevel}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-gold-pale/80 font-semibold">
                    0{index + 1} / 0{items.length}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-cream">
                  {active.label}
                </h3>
                <p className="text-sm font-semibold text-gold-light uppercase tracking-wider mt-1">
                  {product.teluguName}
                </p>

                <p className="mt-4 font-serif italic text-lg text-gold-pale">
                  &ldquo;{active.tagline}&rdquo;
                </p>

                <p className="mt-3 text-sm sm:text-base text-cream/85 leading-relaxed">
                  {product.description}
                </p>

                {/* Price Strip */}
                <div className="mt-6 pt-5 border-t border-gold/30 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-[11px] uppercase tracking-widest text-gold-pale/75">
                      Starting from (250g)
                    </span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-gold-light">
                      {formatINR(product.prices['250g'])}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => addToCart(product, '250g', 1)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-gold/75 text-cream font-semibold text-sm hover:bg-gold/15 transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add 250g
                    </button>

                    <MagneticButton>
                      <Link
                        to={`/product/${product.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold to-gold-light text-brown font-bold text-sm shadow-gold hover:brightness-105 transition-all"
                      >
                        Shop This Product
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick Thumbnail Switcher */}
            <div className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`group rounded-xl p-1.5 border text-left transition-all ${
                    idx === index
                      ? 'bg-maroon border-gold shadow-gold'
                      : 'bg-brown/50 border-gold/25 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.product.image}
                    alt={item.label}
                    className="w-full aspect-square rounded-lg object-cover"
                  />
                  <span className="block mt-1 text-[10px] font-semibold text-cream truncate text-center">
                    {item.product.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
