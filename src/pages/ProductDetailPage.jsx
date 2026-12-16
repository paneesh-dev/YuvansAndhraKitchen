import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Flame,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { PRODUCTS, WEIGHT_OPTIONS, formatINR, getProductBySlug } from '../data/products';
import { useCart } from '../context/CartContext';
import DietaryBadge from '../components/DietaryBadge';
import OrnamentalDivider from '../components/OrnamentalDivider';
import AnimatedProductCard from '../components/AnimatedProductCard';
import MagneticButton from '../components/motion/MagneticButton';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);
  const { addToCart, openCart } = useCart();

  const [selectedWeight, setSelectedWeight] = useState('250g');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedWeight('250g');
    setQuantity(1);
    setActiveImage(0);
    setJustAdded(false);
  }, [slug]);

  if (!product) {
    return (
      <main className="min-h-[75vh] pt-24 bg-parchment flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display text-3xl font-bold text-maroon">Product Not Found</h1>
        <p className="mt-2 text-brown-muted">
          The pickle or podi you&apos;re looking for could not be found.
        </p>
        <Link
          to="/catalog"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-maroon text-cream font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalogue
        </Link>
      </main>
    );
  }

  const galleryImages = product.gallery?.length ? product.gallery : [product.image];
  const unitPrice = product.prices?.[selectedWeight];
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, selectedWeight, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedWeight, quantity);
    navigate('/cart');
  };

  return (
    <main className="bg-parchment min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-brown-muted mb-8 flex-wrap">
          <Link to="/" className="hover:text-maroon">
            Home
          </Link>
          <span>/</span>
          <Link to={`/catalog?category=${product.category}`} className="hover:text-maroon">
            {product.collectionName}
          </Link>
          <span>/</span>
          <span className="font-semibold text-maroon">{product.name}</span>
        </nav>

        {/* Product Main Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 bg-white rounded-3xl gold-frame p-6 sm:p-10">
          {/* Left: Interactive Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/50 bg-cream-warm">
              <AnimatePresence mode="wait">
                <motion.img
                  key={galleryImages[activeImage]}
                  src={galleryImages[activeImage]}
                  alt={`${product.name} view ${activeImage + 1}`}
                  initial={{ opacity: 0.4, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              {product.isBestseller && (
                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon text-gold-light text-xs font-bold border border-gold/60 shadow">
                  <Sparkles className="w-3.5 h-3.5" /> Bestseller
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {galleryImages.map((imgUrl, idx) => (
                <motion.button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === idx
                      ? 'border-maroon ring-2 ring-gold/50'
                      : 'border-gold/35 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right: Info & Purchase Controls */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-2.5 flex-wrap">
              <DietaryBadge isVeg={product.isVeg} size="md" />
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cream text-brown text-xs font-semibold border border-gold/40">
                <Flame className="w-3.5 h-3.5 text-maroon" /> {product.spiceLevel} Spice
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                {product.collectionName}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-maroon">
              {product.name}
            </h1>
            {product.teluguName && (
              <p className="text-base font-semibold text-burgundy mt-1">
                {product.teluguName}
              </p>
            )}

            <div className="mt-5 pb-5 border-b border-gold/30 flex items-baseline gap-3">
              <motion.span
                key={`${selectedWeight}-${quantity}`}
                initial={{ opacity: 0.5, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-2xl sm:text-3xl font-bold text-brown"
              >
                {unitPrice !== null && unitPrice !== undefined
                  ? formatINR(unitPrice * quantity)
                  : 'Price on Request (INR)'}
              </motion.span>
              {unitPrice !== null && unitPrice !== undefined && quantity > 1 && (
                <span className="text-xs text-brown-muted">
                  ({formatINR(unitPrice)} per {selectedWeight})
                </span>
              )}
            </div>

            <p className="mt-5 text-brown-muted leading-relaxed text-sm sm:text-base">
              {product.description}
            </p>

            {/* Pairing Highlight */}
            <div className="mt-4 rounded-xl bg-cream-light border border-gold/45 px-4 py-3 text-xs sm:text-sm text-brown">
              <strong className="text-maroon">Serving Suggestion:</strong> {product.pairingNote}
            </div>

            {/* Weight Selection */}
            <div className="mt-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-brown-muted mb-2.5">
                Select Pack Weight
              </label>
              <div className="grid grid-cols-3 gap-3">
                {WEIGHT_OPTIONS.map((weight) => {
                  const p = product.prices?.[weight];
                  const active = selectedWeight === weight;
                  return (
                    <motion.button
                      key={weight}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedWeight(weight)}
                      className={`py-3 px-3 rounded-xl border-2 text-center transition-all ${
                        active
                          ? 'bg-maroon text-cream border-maroon shadow-card'
                          : 'bg-cream-light text-brown border-gold/40 hover:border-maroon/50'
                      }`}
                    >
                      <span className="block text-sm font-bold">{weight}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          active ? 'text-gold-light' : 'text-brown-muted'
                        }`}
                      >
                        {p !== null && p !== undefined ? formatINR(p) : 'Ask Price'}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="inline-flex items-center justify-between rounded-xl border-2 border-gold/50 bg-cream-light px-2 py-1.5 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-brown hover:text-maroon"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-brown text-base">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2 text-brown hover:text-maroon"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleAddToCart}
                className={`flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm border-2 transition-all ${
                  justAdded
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-cream text-maroon border-maroon hover:bg-maroon hover:text-cream'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add to Cart
                  </>
                )}
              </motion.button>

              <MagneticButton className="flex-1">
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold to-gold-light text-brown font-bold text-sm shadow-gold hover:brightness-105 transition-all"
                >
                  <Zap className="w-4 h-4" /> Buy Now
                </button>
              </MagneticButton>
            </div>

            {justAdded && (
              <button
                type="button"
                onClick={openCart}
                className="mt-3 text-left text-xs font-semibold text-maroon hover:underline"
              >
                View items in Shopping Bag →
              </button>
            )}

            {/* Ingredients */}
            <div className="mt-8 pt-6 border-t border-gold/30">
              <h2 className="font-display text-lg font-bold text-maroon mb-3">
                Authentic Ingredients
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="px-3 py-1 rounded-full bg-cream-light border border-gold/45 text-xs font-medium text-brown"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Storage & Delivery Cards */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-cream-light border border-gold/40 p-4">
                <div className="flex items-center gap-2 text-maroon font-bold text-xs uppercase tracking-wider">
                  <Package className="w-4 h-4" /> Storage Instructions
                </div>
                <p className="mt-1.5 text-xs text-brown-muted leading-relaxed">
                  {product.storageInstructions}
                </p>
              </div>
              <div className="rounded-xl bg-cream-light border border-gold/40 p-4">
                <div className="flex items-center gap-2 text-maroon font-bold text-xs uppercase tracking-wider">
                  <Truck className="w-4 h-4" /> Delivery Information
                </div>
                <p className="mt-1.5 text-xs text-brown-muted leading-relaxed">
                  {product.deliveryInfo}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-brown-soft">
              <ShieldCheck className="w-4 h-4 text-maroon" />
              100% Homemade in Bengaluru &bull; No Artificial Preservatives
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16">
            <div className="text-center mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-maroon">
                More from {product.collectionName}
              </h2>
              <OrnamentalDivider className="mt-4" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {related.map((item, idx) => (
                <AnimatedProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
