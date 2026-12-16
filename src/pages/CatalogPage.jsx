import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Search, SlidersHorizontal, X } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/products';
import OrnamentalDivider from '../components/OrnamentalDivider';
import AnimatedProductCard from '../components/AnimatedProductCard';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Homemade Items', count: PRODUCTS.length },
  {
    id: 'pickles',
    label: 'Traditional Pickles',
    count: PRODUCTS.filter((p) => p.category === 'pickles').length,
  },
  {
    id: 'podis',
    label: 'Traditional Podis',
    count: PRODUCTS.filter((p) => p.category === 'podis').length,
  },
  {
    id: 'non-veg',
    label: 'Non-Veg Specials',
    count: PRODUCTS.filter((p) => p.category === 'non-veg').length,
  },
];

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [dietFilter, setDietFilter] = useState('all');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const setCategory = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next);
  };

  const activeCollectionMeta = COLLECTIONS.find((c) => c.id === activeCategory);
  const isNonVegTheme = activeCategory === 'non-veg';

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (dietFilter === 'veg' && !p.isVeg) return false;
      if (dietFilter === 'non-veg' && p.isVeg) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.teluguName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, dietFilter, query]);

  return (
    <main
      className={
        isNonVegTheme
          ? 'bg-dark-heritage min-h-screen pt-20'
          : 'bg-parchment min-h-screen pt-20'
      }
    >
      {/* Page Banner */}
      <section className="bg-maroon text-cream border-b-2 border-gold/50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-maroon-dark border border-gold/50 text-gold-light text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Flame className="w-3.5 h-3.5" />
            {activeCollectionMeta ? activeCollectionMeta.subtitle : "Yuvan's Andhra Kitchen Catalogue"}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-cream">
            {activeCollectionMeta ? activeCollectionMeta.title : 'Authentic Pickles & Podis'}
          </h1>
          <p className="mt-3 text-cream/85 max-w-2xl mx-auto text-sm sm:text-base">
            {activeCollectionMeta
              ? activeCollectionMeta.description
              : 'Browse all 29 authentic homemade Andhra pickles, freshly ground podis, and Konaseema non-vegetarian special pickles.'}
          </p>
          <OrnamentalDivider light className="mt-6" />
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-2xl bg-white/95 border border-gold/50 p-4 sm:p-5 shadow-card space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                    active
                      ? 'bg-maroon text-cream border-maroon shadow'
                      : 'bg-cream-light text-brown border-gold/45 hover:border-maroon/50'
                  }`}
                >
                  {tab.label}{' '}
                  <span className={active ? 'text-gold-light' : 'text-brown-soft'}>
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between pt-2 border-t border-gold/25">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-brown-soft absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by name, Telugu name, or ingredient..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-cream-light border border-gold/50 text-sm text-brown placeholder:text-brown-soft focus:outline-none focus:border-maroon"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-brown-soft hover:text-maroon"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brown-muted mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5" /> Diet:
              </span>
              {[
                { id: 'all', label: 'All' },
                { id: 'veg', label: 'Pure Veg' },
                { id: 'non-veg', label: 'Non-Veg' },
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDietFilter(d.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    dietFilter === d.id
                      ? 'bg-brown text-cream border-brown'
                      : 'bg-cream-light text-brown border-gold/40 hover:border-brown/50'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Animated Results Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white border border-gold/40 p-12 text-center shadow-card">
            <h2 className="font-display text-2xl font-bold text-maroon">No matching items found</h2>
            <p className="mt-2 text-sm text-brown-muted">
              Try clearing your search filter or switching to another collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDietFilter('all');
                setCategory('all');
              }}
              className="mt-5 px-6 py-2.5 rounded-full bg-maroon text-cream text-sm font-semibold"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                >
                  <AnimatedProductCard
                    product={product}
                    darkTheme={isNonVegTheme}
                    index={idx}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </main>
  );
}
