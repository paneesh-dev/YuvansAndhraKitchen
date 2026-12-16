import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import DietaryBadge from './DietaryBadge';

export default function SearchModal() {
  const { isSearchOpen, closeSearch } = useCart();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isSearchOpen) closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.teluguName.toLowerCase().includes(q) ||
        p.collectionName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-brown/75 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={closeSearch}
        >
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-cream-light border-2 border-gold/60 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 bg-maroon text-cream border-b border-gold/40">
              <Search className="w-5 h-5 text-gold-light shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Avakaya, Gongura, Kandi Podi, Mutton Pickle, Garlic..."
                className="w-full bg-transparent text-cream placeholder:text-cream/60 text-base focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="p-1.5 rounded-full hover:bg-maroon-dark transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 max-h-[62vh] overflow-y-auto divide-y divide-gold/20">
              <div className="pb-2 px-1 flex items-center justify-between text-xs uppercase tracking-wider text-brown-muted font-semibold">
                <span>{query ? `Matches (${results.length})` : 'Popular Homemade Picks'}</span>
                <Link
                  to={`/catalog${query ? `?q=${encodeURIComponent(query)}` : ''}`}
                  onClick={closeSearch}
                  className="text-maroon hover:underline inline-flex items-center gap-1"
                >
                  View all in catalogue <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {results.length === 0 ? (
                <div className="py-10 text-center text-brown-muted">
                  No pickles or podis matched &ldquo;{query}&rdquo;. Try Avakaya, Gongura, Podi, or Prawns.
                </div>
              ) : (
                results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="flex items-center gap-4 py-3 px-2 rounded-xl hover:bg-cream transition-colors group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-14 rounded-lg object-cover border border-gold/40 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-display font-bold text-brown group-hover:text-maroon transition-colors">
                          {product.name}
                        </span>
                        <span className="text-xs text-brown-muted">({product.teluguName})</span>
                        <DietaryBadge isVeg={product.isVeg} showLabel={false} />
                      </div>
                      <p className="text-xs text-brown-muted truncate mt-0.5">
                        {product.collectionName} • {product.shortDescription}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-maroon shrink-0">
                      {formatINR(product.prices['250g'])}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
