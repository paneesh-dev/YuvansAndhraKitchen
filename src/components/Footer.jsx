import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '../data/products';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const pickles = PRODUCTS.filter((p) => p.category === 'pickles').slice(0, 6);
  const podis = PRODUCTS.filter((p) => p.category === 'podis').slice(0, 6);

  return (
    <footer className="bg-maroon-dark text-cream border-t-4 border-gold/75">
      {/* Decorative Gold Strip */}
      <div className="h-1 bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <BrandLogo size={64} />
              <div>
                <span className="block font-display text-2xl font-bold text-cream">
                  {BRAND_INFO.name}
                </span>
                <span className="block text-xs uppercase tracking-[0.18em] text-gold-light mt-0.5">
                  {BRAND_INFO.tagline}
                </span>
              </div>
            </Link>

            <p className="text-sm text-cream/80 leading-relaxed max-w-sm">
              Authentic homemade Andhra pickles, traditional freshly roasted podis, and Konaseema
              non-vegetarian special pickles — crafted in small batches without artificial
              preservatives.
            </p>

            <p className="text-xs font-serif italic text-gold-light">
              &ldquo;{BRAND_INFO.secondaryTagline}&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-gold-light uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/85">
              <li>
                <Link to="/" className="hover:text-gold-light transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="hover:text-gold-light transition-colors">
                  Full Catalogue
                </Link>
              </li>
              <li>
                <Link
                  to="/catalog?category=non-veg"
                  className="hover:text-gold-light transition-colors"
                >
                  Non-Veg Specials
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-gold-light transition-colors">
                  Shopping Cart &amp; Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Pickles Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-gold-light uppercase tracking-wider mb-4">
              Pickles
            </h3>
            <ul className="space-y-2 text-sm text-cream/85">
              {pickles.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/product/${p.slug}`}
                    className="hover:text-gold-light transition-colors"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Podis Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-gold-light uppercase tracking-wider mb-4">
              Podis
            </h3>
            <ul className="space-y-2 text-sm text-cream/85">
              {podis.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/product/${p.slug}`}
                    className="hover:text-gold-light transition-colors"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-gold-light uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-gold-light transition-colors break-all"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <span>{BRAND_INFO.location}</span>
              </li>
            </ul>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gold/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/65">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p>Authentic Recipes &bull; Homemade Goodness &bull; Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
