import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/#our-story' },
  { label: 'Pickles', to: '/catalog?category=pickles' },
  { label: 'Podis', to: '/catalog?category=podis' },
  { label: 'Non-Veg Specials', to: '/catalog?category=non-veg' },
  { label: 'Contact', to: '/#contact' },
];

export default function Navbar() {
  const { totalItems, openCart, openSearch } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  const handleNavClick = (e, to) => {
    if (to.startsWith('/#')) {
      e.preventDefault();
      const targetId = to.slice(2);
      setMobileOpen(false);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-maroon/95 backdrop-blur-md border-gold/40 shadow-heritage'
          : 'bg-maroon border-gold/30'
      }`}
    >
      {/* Top Heritage Gold Hairline Accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo + Title */}
          <Link
            to="/"
            className="flex items-center gap-3 group shrink-0 focus:outline-none"
          >
            <BrandLogo
              size={52}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block font-display text-lg sm:text-xl font-bold text-cream tracking-wide">
                Yuvan&apos;s Andhra Kitchen
              </span>
              <span className="hidden sm:block text-[11px] uppercase tracking-[0.2em] text-gold-light">
                Traditional Taste • Homemade Love
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/' && !location.hash
                  : location.pathname + location.search === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item.to)}
                  className={`relative text-sm font-medium tracking-wide transition-colors py-1 ${
                    isActive
                      ? 'text-gold-light'
                      : 'text-cream/90 hover:text-gold-light'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-gold-light transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search pickles and podis"
              className="p-2.5 rounded-full text-cream/90 hover:text-gold-light hover:bg-maroon-dark/60 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping bag"
              className="relative p-2.5 rounded-full text-cream/90 hover:text-gold-light hover:bg-maroon-dark/60 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-gold text-brown text-[11px] font-bold flex items-center justify-center shadow"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>

            <Link
              to="/catalog"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-gradient-to-r from-gold to-gold-light text-brown font-semibold text-sm shadow-gold hover:brightness-105 active:scale-[0.98] transition-all"
            >
              Order Now
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 rounded-lg text-cream hover:bg-maroon-dark/60 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="lg:hidden overflow-hidden bg-maroon-dark border-t border-gold/25"
          >
            <div className="px-4 py-5 space-y-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item.to)}
                  className="block px-3 py-2.5 rounded-lg text-cream/95 hover:bg-maroon hover:text-gold-light font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 flex gap-3">
                <Link
                  to="/catalog"
                  className="flex-1 text-center py-2.5 rounded-full bg-gold text-brown font-semibold text-sm shadow"
                >
                  Order Now
                </Link>
                <Link
                  to="/cart"
                  className="flex-1 text-center py-2.5 rounded-full border border-gold/60 text-cream font-semibold text-sm"
                >
                  View Cart ({totalItems})
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
