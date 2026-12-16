import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Flame, ShoppingBag, Sparkles, Zap } from 'lucide-react';
import { WEIGHT_OPTIONS, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import { useMotionConfig } from '../hooks/useMotionConfig';
import DietaryBadge from './DietaryBadge';

export default function AnimatedProductCard({
  product,
  darkTheme = false,
  index = 0,
  showParticles = false,
}) {
  const [selectedWeight, setSelectedWeight] = useState('250g');
  const [justAdded, setJustAdded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const cardRef = useRef(null);

  const { addToCart, openCart } = useCart();
  const navigate = useNavigate();
  const { prefersReduced, enableComplexMotion } = useMotionConfig();

  const currentPrice = product.prices?.[selectedWeight];

  const handleMouseMove = (e) => {
    if (!enableComplexMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 7,
      rotateY: px * 7,
    });
  };

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 });

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product, selectedWeight, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    addToCart(product, selectedWeight, 1);
    navigate('/cart');
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={prefersReduced ? false : { opacity: 0, y: 26, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.36),
        ease: [0.22, 1, 0.36, 1],
      }}
      animate={
        enableComplexMotion
          ? { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
          : { rotateX: 0, rotateY: 0 }
      }
      style={{ perspective: 950, transformStyle: 'preserve-3d' }}
      className="h-full"
    >
      <article
        className={`group relative flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-300 ${
          darkTheme
            ? 'bg-cream-light border-2 border-gold/60 shadow-heritage hover:border-gold-light hover:shadow-[0_18px_45px_-10px_rgba(223,190,126,0.45)]'
            : 'bg-white border border-gold/45 shadow-card hover:border-gold hover:shadow-[0_18px_42px_-12px_rgba(196,154,80,0.42)]'
        }`}
      >
        {/* Subtle Gold Particle Accents for Featured Podi Bowls */}
        {showParticles && product.isBestseller && !prefersReduced && (
          <div className="pointer-events-none absolute top-3 right-12 z-20 flex gap-1" aria-hidden="true">
            <motion.span
              animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-gold-light"
            />
            <motion.span
              animate={{ y: [0, -8, 0], opacity: [0.3, 0.9, 0.3] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: 0.4 }}
              className="w-1 h-1 rounded-full bg-gold mt-1"
            />
          </div>
        )}

        {/* Product Image with Loading Skeleton & Smooth Zoom */}
        <Link
          to={`/product/${product.slug}`}
          className="relative block aspect-[4/3] overflow-hidden bg-cream-warm"
        >
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-r from-cream-warm via-cream-light to-cream-warm animate-pulse" />
          )}

          <motion.img
            src={product.image}
            alt={`${product.name} (${product.teluguName})`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Subtle gold border inner flash on hover */}
          <div className="absolute inset-0 ring-1 ring-inset ring-gold/0 group-hover:ring-gold/55 transition-all duration-300 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-brown/50 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />

          {/* Top Left Dietary Badge */}
          <div className="absolute top-3 left-3 z-10">
            <DietaryBadge isVeg={product.isVeg} />
          </div>

          {/* Top Right Bestseller Ribbon */}
          {product.isBestseller && (
            <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-maroon text-gold-light text-[11px] font-bold tracking-wide border border-gold/60 shadow">
              <Sparkles className="w-3 h-3" />
              Bestseller
            </div>
          )}

          {/* Bottom Spice Indicator */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-cream">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brown/75 backdrop-blur-sm">
              <Flame className="w-3 h-3 text-gold-light" />
              {product.spiceLevel}
            </span>
            <span className="opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-[11px] font-medium bg-maroon/90 px-2.5 py-0.5 rounded-full border border-gold/45">
              View Details →
            </span>
          </div>
        </Link>

        {/* Card Content with Upward Hover Lift */}
        <div className="flex flex-col flex-1 p-5 transition-transform duration-300 group-hover:-translate-y-1">
          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="font-display text-xl font-bold text-brown group-hover:text-maroon transition-colors leading-snug">
              {product.name}
            </h3>
            {product.teluguName && (
              <p className="text-xs font-semibold uppercase tracking-wider text-maroon/80 mt-0.5">
                {product.teluguName}
              </p>
            )}
          </Link>

          <p className="mt-2.5 text-sm text-brown-muted leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>

          {/* Weight Selector */}
          <div className="mt-4 pt-3 border-t border-gold/25">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-brown-soft">
                Pack Weight
              </span>
              <span className="text-base font-bold text-maroon">
                {formatINR(currentPrice)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {WEIGHT_OPTIONS.map((weight) => {
                const active = selectedWeight === weight;
                return (
                  <button
                    key={weight}
                    type="button"
                    onClick={() => setSelectedWeight(weight)}
                    className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      active
                        ? 'bg-maroon text-cream border-maroon shadow-sm'
                        : 'bg-cream-light text-brown border-gold/40 hover:border-maroon/50'
                    }`}
                  >
                    {weight}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-auto pt-4 flex items-center gap-2 transition-all duration-300">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleAdd}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                justAdded
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-cream text-maroon border-maroon/35 hover:bg-maroon hover:text-cream'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" /> Added
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </>
              )}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleBuyNow}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold to-gold-light text-brown font-bold text-xs sm:text-sm shadow-sm hover:brightness-105 transition-all"
            >
              <Zap className="w-4 h-4" /> Buy Now
            </motion.button>
          </div>

          {justAdded && (
            <button
              type="button"
              onClick={openCart}
              className="mt-2 text-center text-xs font-semibold text-maroon hover:underline"
            >
              Open Shopping Bag →
            </button>
          )}
        </div>
      </article>
    </motion.div>
  );
}
