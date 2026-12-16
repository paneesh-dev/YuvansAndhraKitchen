import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartToast() {
  const { toastItem, dismissToast, openCart } = useCart();

  return (
    <AnimatePresence>
      {toastItem && (
        <motion.div
          key={toastItem.timestamp}
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="fixed bottom-5 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-sm z-40 rounded-2xl bg-brown text-cream border border-gold/65 shadow-2xl p-3.5 flex items-center gap-3"
        >
          <img
            src={toastItem.image}
            alt={toastItem.name}
            className="w-12 h-12 rounded-xl object-cover border border-gold/40 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-gold-light">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              Added to Basket
            </div>
            <p className="text-sm font-semibold truncate">
              {toastItem.name} ({toastItem.weight})
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openCart();
            }}
            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gold text-brown text-xs font-bold hover:brightness-105"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Bag
          </button>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-cream/60 hover:text-cream p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
