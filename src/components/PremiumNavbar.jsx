import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import MagneticButton from './motion/MagneticButton';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Catering', to: '/#catering' },
  { label: 'Our Story', to: '/#our-story' },
  { label: 'Pickles', to: '/catalog?category=pickles' },
  { label: 'Podis', to: '/catalog?category=podis' },
  { label: 'Non-Veg Specials', to: '/catalog?category=non-veg' },
  { label: 'Contact', to: '/#contact' },
];

export default function PremiumNavbar() {
  const { totalItems, openCart, openSearch, cartBounceKey } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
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
        }, 160);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isTransparent = isHomePage && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        isTransparent
          ? 'bg-gradient-to-b from-brown/75 via-maroon/35 to-transparent border-b border-gold/15'
          : 'bg-maroon/95 backdrop-blur-md border-b border-gold/40 shadow-heritage'
      }`}
    >
      {/* Top Gold Hairline */}
      <div
        className={`h-[2px] w-full bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark transition-opacity duration-300 ${
          isTransparent ? 'opacity-65' : 'opacity-100'
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'h-16 sm:h-[72px]' : 'h-20'
          }`}
        >
          {/* Logo & Brand Name with Smooth Scale */}
          <Link
            to="/"
            className="flex items-center gap-3 group shrink-0 focus:outline-none"
          >
            <motion.div
              animate={{ scale: scrolled ? 0.88 : 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <BrandLogo
                size={52}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </motion.div>
            <div className="leading-tight">
              <span className="block font-display text-lg sm:text-xl font-bold text-cream tracking-wide">
                Yuvan&apos;s Andhra Kitchen
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.22em] text-gold-light">
                Traditional Taste &bull; Homemade Love
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Animated Gold Underlines */}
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
                  className={`group relative text-sm font-medium tracking-wide transition-colors py-1.5 ${
                    isActive
                      ? 'text-gold-light'
                      : 'text-cream/90 hover:text-gold-light'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark origin-left transition-transform duration-300 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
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
              className="p-2.5 rounded-full text-cream/90 hover:text-gold-light hover:bg-maroon-dark/55 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Button with Bounce on Item Add */}
            <motion.button
              key={cartBounceKey}
              type="button"
              onClick={openCart}
              aria-label="Open shopping bag"
              initial={cartBounceKey > 0 ? { scale: 0.82 } : false}
              animate={cartBounceKey > 0 ? { scale: [1, 1.24, 0.94, 1.05, 1] } : { scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative p-2.5 rounded-full text-cream/90 hover:text-gold-light hover:bg-maroon-dark/55 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-gold text-brown text-[11px] font-bold flex items-center justify-center shadow"
                >
                  {totalItems}
                </motion.span>
              )}
            </motion.button>

            <MagneticButton className="hidden sm:inline-block">
              <Link
                to="/catalog"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-gradient-to-r from-gold to-gold-light text-brown font-bold text-sm shadow-gold hover:brightness-105 active:scale-[0.98] transition-all"
              >
                Order Now
              </Link>
            </MagneticButton>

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
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-maroon-dark/98 backdrop-blur-md border-t border-gold/25"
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
                  className="flex-1 text-center py-2.5 rounded-full bg-gold text-brown font-bold text-sm shadow"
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
