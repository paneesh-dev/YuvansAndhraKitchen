import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Flame, ShoppingBag, Sparkles, Zap } from 'lucide-react';
import { WEIGHT_OPTIONS, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import DietaryBadge from './DietaryBadge';

export default function ProductCard({ product, darkTheme = false }) {
  const [selectedWeight, setSelectedWeight] = useState('250g');
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart, openCart } = useCart();
  const navigate = useNavigate();

  const currentPrice = product.prices?.[selectedWeight];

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
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45 }}
      className={`group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 ${
        darkTheme
          ? 'bg-cream-light border-2 border-gold/60 shadow-heritage hover:shadow-gold hover:-translate-y-1'
          : 'bg-white border border-gold/45 shadow-card hover:shadow-heritage hover:border-gold hover:-translate-y-1'
      }`}
    >
      {/* Product Photo with Hover Zoom */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-cream-warm"
      >
        <img
          src={product.image}
          alt={`${product.name} (${product.teluguName})`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
        />

        {/* Subtle warm bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-brown/45 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />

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
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brown/70 backdrop-blur-sm">
            <Flame className="w-3 h-3 text-gold-light" />
            {product.spiceLevel}
          </span>
          <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-medium bg-maroon/85 px-2.5 py-0.5 rounded-full border border-gold/40">
            View Details →
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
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
            <span className="text-sm font-bold text-maroon">
              {currentPrice !== null && currentPrice !== undefined
                ? formatINR(currentPrice)
                : 'INR • Price on Request'}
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
        <div className="mt-auto pt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
              justAdded
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-cream text-maroon border-maroon/30 hover:bg-maroon hover:text-cream'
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
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold to-gold-light text-brown font-bold text-xs sm:text-sm shadow-sm hover:brightness-105 active:scale-[0.98] transition-all"
          >
            <Zap className="w-4 h-4" /> Buy Now
          </button>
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
    </motion.article>
  );
}
