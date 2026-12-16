import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { WEIGHT_OPTIONS, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    updateWeight,
    totalItems,
    subtotal,
    hasUnpricedItems,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-brown/65 backdrop-blur-xs"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-cream-light border-l-2 border-gold/60 shadow-2xl flex flex-col"
            aria-label="Shopping Cart Drawer"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-maroon text-cream flex items-center justify-between border-b border-gold/40">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-gold-light" />
                <h2 className="font-display text-xl font-bold">
                  Your Basket ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close basket"
                className="p-1.5 rounded-full hover:bg-maroon-dark transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <div className="w-16 h-16 rounded-full bg-maroon/10 text-maroon flex items-center justify-center mb-4">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-brown">
                    Your basket is empty
                  </h3>
                  <p className="mt-2 text-sm text-brown-muted max-w-xs">
                    Explore our homemade Avakaya, Gongura, freshly ground Podis, and Konaseema
                    Non-Veg Specials.
                  </p>
                  <Link
                    to="/catalog"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-maroon text-cream font-semibold text-sm hover:bg-burgundy transition-colors"
                  >
                    Browse Catalogue <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                items.map((item) => {
                  const unitPrice = item.prices?.[item.weight];
                  return (
                    <div
                      key={`${item.id}-${item.weight}`}
                      className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-gold/40 shadow-sm"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover border border-gold/30 shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={closeCart}
                              className="font-display font-bold text-brown hover:text-maroon transition-colors text-base leading-tight block"
                            >
                              {item.name}
                            </Link>
                            <span className="text-[11px] text-brown-muted">
                              {item.teluguName}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id, item.weight)}
                            aria-label={`Remove ${item.name}`}
                            className="text-brown-soft hover:text-maroon p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Weight Switcher */}
                        <div className="mt-2 flex items-center gap-1.5">
                          {WEIGHT_OPTIONS.map((w) => (
                            <button
                              key={w}
                              type="button"
                              onClick={() => updateWeight(item.id, item.weight, w)}
                              className={`px-2 py-0.5 rounded text-[11px] font-semibold border transition-colors ${
                                item.weight === w
                                  ? 'bg-maroon text-cream border-maroon'
                                  : 'bg-cream-light text-brown border-gold/40 hover:border-maroon/40'
                              }`}
                            >
                              {w}
                            </button>
                          ))}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-gold/50 bg-cream-light">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.weight, -1)}
                              className="p-1.5 text-brown hover:text-maroon"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-brown">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.weight, 1)}
                              className="p-1.5 text-brown hover:text-maroon"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-maroon">
                            {unitPrice !== null && unitPrice !== undefined
                              ? formatINR(unitPrice * item.quantity)
                              : 'Price on Request'}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 bg-white border-t border-gold/40 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-brown-muted">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold text-brown">
                      {hasUnpricedItems && subtotal === 0
                        ? 'Confirm on WhatsApp'
                        : formatINR(subtotal)}
                    </span>
                  </div>
                  {hasUnpricedItems && (
                    <p className="text-xs text-brown-soft">
                      Some items are currently marked &ldquo;Price on Request&rdquo; and will be
                      confirmed when you place your order on WhatsApp.
                    </p>
                  )}
                </div>

                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-gradient-to-r from-maroon to-burgundy text-cream font-bold text-sm shadow-heritage hover:brightness-110 transition-all"
                >
                  Proceed to Checkout &amp; WhatsApp Order
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
