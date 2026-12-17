import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Briefcase,
  Cake,
  CalendarHeart,
  Clock,
  Coffee,
  Flame,
  Gem,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  PartyPopper,
  Sparkles,
  Truck,
  Users,
  Utensils,
} from 'lucide-react';
import { BRAND_INFO } from '../data/products';
import { buildCateringWhatsAppUrl } from '../utils/whatsapp';
import { useMotionConfig } from '../hooks/useMotionConfig';
import OrnamentalDivider from './OrnamentalDivider';
import MagneticButton from './motion/MagneticButton';
import {
  CoconutTreeSvg,
  DravidianTempleGopuramSvg,
  VillageHutSvg,
} from './village/VillageScenery';

const OFFICE_CATERING_ITEMS = [
  { label: 'Daily Office Lunch', icon: Briefcase },
  { label: 'Team Lunch', icon: Users },
  { label: 'Office Parties', icon: PartyPopper },
  { label: 'Meetings', icon: CalendarHeart },
  { label: 'Evening Snacks', icon: Coffee },
];

const CELEBRATION_ITEMS = [
  { label: 'House Warming Ceremony', icon: Home },
  { label: 'Engagements & Anniversaries', icon: Gem },
  { label: 'Birthdays', icon: Cake },
  { label: 'Festivals', icon: Flame },
  { label: 'Family Functions', icon: Users },
];

const VEG_PICKLE_VARIETIES = [
  'Mango / Avakaya Pickle',
  'Gongura Pickle',
  'Tomato Pickle',
  'Lemon / Nimmakaya Pickle',
  'Allam / Ginger Pickle',
  'Usirikaya / Amla Pickle',
  'Dosa Kaya Pickle',
  'Cauliflower Pickle',
  'Drumstick Pickle',
  'Garlic Pickle',
  'Ripe Red Chilli Pickle',
  'Green Chilli Pickle',
];

const NON_VEG_PICKLE_VARIETIES = [
  'Chicken Pickle (Bone)',
  'Chicken Boneless Pickle',
  'Mutton Pickle (Bone)',
  'Mutton Boneless Pickle',
  'Prawns Pickle',
  'Fish Pickle',
];

const PODI_VARIETIES = [
  'Kandi Podi',
  'Palli / Peanut Podi',
  'Karam Podi / Idli Podi',
  'Karivepaku / Curry Leaves Podi',
  'Vellulli / Garlic Podi',
  'Nuvvulu / Sesame Podi',
  'Kobbari Podi',
  'Munagaku / Drumstick Leaves Podi',
  'Karivepaku (as above)',
  'Dry Prawns Podi Special',
];

export default function CateringBanner() {
  const { prefersReduced } = useMotionConfig();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const sceneryParallaxY = useTransform(scrollYProgress, [0, 1], [-14, prefersReduced ? -14 : 18]);

  const fadeProps = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.12 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="catering"
      ref={sectionRef}
      className="relative overflow-hidden bg-village-golden text-brown border-y-2 border-gold/70"
    >
      {/* Top Traditional Red & Gold Floral Border */}
      <div className="andhra-floral-strip w-full" aria-hidden="true" />

      {/* Decorative Village Scenery Corners (Non-obstructive, subtle parallax) */}
      <motion.div
        style={{ y: sceneryParallaxY }}
        className="absolute top-6 left-0 z-0 pointer-events-none select-none flex items-end opacity-25 sm:opacity-45 lg:opacity-65"
        aria-hidden="true"
      >
        <div className="h-36 sm:h-48 lg:h-56 -ml-5">
          <CoconutTreeSvg />
        </div>
        <div className="hidden md:block w-28 lg:w-36 -ml-10 mb-1 opacity-80">
          <VillageHutSvg />
        </div>
      </motion.div>

      <motion.div
        style={{ y: sceneryParallaxY }}
        className="absolute top-6 right-0 z-0 pointer-events-none select-none flex items-end justify-end opacity-20 sm:opacity-40 lg:opacity-60"
        aria-hidden="true"
      >
        <div className="h-40 sm:h-52 lg:h-60 -mr-4 sm:mr-2">
          <DravidianTempleGopuramSvg className="h-full w-auto" />
        </div>
        <div className="hidden sm:block h-36 lg:h-48 -ml-12 -mr-4">
          <CoconutTreeSvg mirror />
        </div>
      </motion.div>

      {/* Main Catering Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Ornate Crest Header */}
        <motion.div {...fadeProps(0)} className="text-center max-w-3xl mx-auto">
          <div className="inline-block rounded-[28px] bg-gradient-to-b from-maroon via-maroon to-maroon-dark border-2 border-gold px-6 sm:px-10 py-5 sm:py-6 shadow-heritage relative">
            <div className="inline-flex items-center gap-1.5 text-gold-light text-[11px] font-bold uppercase tracking-[0.22em] mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Catering &amp; Bulk Homemade Orders
              <Sparkles className="w-3.5 h-3.5" />
            </div>

            <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-cream leading-tight">
              Yuvan&apos;s Andhra Kitchen &ndash; 100% Homemade
            </h2>

            <div className="mt-3 inline-flex items-center justify-center px-5 py-1 rounded-full bg-maroon-dark/80 border border-gold/60 text-gold-light font-serif italic text-base sm:text-lg">
              Konaseema Tastes... Purely Homemade ❤️
            </div>

            <p className="mt-2 text-xs sm:text-sm font-semibold tracking-wide text-gold-pale">
              Traditional Taste. Homemade Love.
            </p>
          </div>

          <p className="mt-4 text-xs sm:text-sm font-semibold text-maroon tracking-wide">
            Your Menu, Your Way - Fully Customised For You &diams; Made Fresh, Just For Your Occasion
          </p>
          <OrnamentalDivider className="mt-3" />
        </motion.div>

        {/* Two Side-by-Side Service Cards (Stack vertically on mobile) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Office Catering */}
          <motion.div
            {...fadeProps(0.08)}
            className="group rounded-3xl bg-cream-light/92 backdrop-blur-sm border-2 border-gold/75 shadow-card hover:shadow-heritage hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
          >
            <div className="bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark border-b-2 border-gold px-5 py-3.5 flex items-center justify-center gap-2.5 text-center">
              <Sparkles className="w-4 h-4 text-gold-light shrink-0" />
              <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-cream">
                Office Catering
              </h3>
              <Sparkles className="w-4 h-4 text-gold-light shrink-0" />
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <ul className="space-y-3">
                {OFFICE_CATERING_ITEMS.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3.5 text-sm sm:text-base font-semibold text-brown group-hover:translate-x-0.5 transition-transform"
                  >
                    <span className="w-9 h-9 rounded-full bg-gold/20 border border-gold/60 text-maroon flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3.5 border-t border-gold/45 flex items-start gap-3 text-sm font-semibold text-maroon">
                <span className="w-8 h-8 rounded-full bg-maroon text-gold-light flex items-center justify-center shrink-0 mt-0.5">
                  <Utensils className="w-4 h-4" />
                </span>
                <p className="leading-snug">
                  Veg Meals, Non-Veg Meals, Biryani and Tiffins.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Celebrations & Family Functions */}
          <motion.div
            {...fadeProps(0.14)}
            className="group rounded-3xl bg-cream-light/92 backdrop-blur-sm border-2 border-gold/75 shadow-card hover:shadow-heritage hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
          >
            <div className="bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark border-b-2 border-gold px-5 py-3.5 flex items-center justify-center gap-2.5 text-center">
              <Sparkles className="w-4 h-4 text-gold-light shrink-0" />
              <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-cream">
                Celebrations &amp; Family Functions
              </h3>
              <Sparkles className="w-4 h-4 text-gold-light shrink-0" />
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <ul className="space-y-3">
                {CELEBRATION_ITEMS.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3.5 text-sm sm:text-base font-semibold text-brown group-hover:translate-x-0.5 transition-transform"
                  >
                    <span className="w-9 h-9 rounded-full bg-gold/20 border border-gold/60 text-maroon flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3.5 border-t border-gold/45 flex items-start gap-3 text-sm font-semibold text-maroon">
                <span className="w-8 h-8 rounded-full bg-maroon text-gold-light flex items-center justify-center shrink-0 mt-0.5">
                  <Utensils className="w-4 h-4" />
                </span>
                <p className="leading-snug">
                  Veg Meals &amp; Non-Veg Meals (Traditional Andhra Thali)
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Our Specials 3-Column Showcase */}
        <motion.div
          {...fadeProps(0.2)}
          className="mt-8 rounded-3xl bg-cream-light/95 border-2 border-gold/80 shadow-heritage overflow-hidden"
        >
          <div className="bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark border-b-2 border-gold px-5 py-3 flex items-center justify-center gap-3">
            <Sparkles className="w-4 h-4 text-gold-light" />
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wider text-cream">
              Our Specials
            </h3>
            <Sparkles className="w-4 h-4 text-gold-light" />
          </div>

          <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-3 gap-6 md:divide-x md:divide-gold/45">
            {/* Column 1: Veg Pickles – 12 Varieties */}
            <div className="flex flex-col items-center text-center">
              <div className="w-full max-w-xs px-4 py-1.5 rounded-full bg-maroon text-gold-light border border-gold/70 font-display text-sm sm:text-base font-bold uppercase tracking-wide shadow-sm">
                Veg Pickles &ndash; 12 Varieties
              </div>
              <ul className="mt-4 space-y-1.5 text-sm font-medium text-brown">
                {VEG_PICKLE_VARIETIES.map((item) => (
                  <li key={item} className="hover:text-maroon transition-colors">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Non-Veg Pickles – 6 Varieties */}
            <div className="flex flex-col items-center text-center md:pl-6 pt-4 md:pt-0 border-t md:border-t-0 border-gold/35">
              <div className="w-full max-w-xs px-4 py-1.5 rounded-full bg-maroon text-gold-light border border-gold/70 font-display text-sm sm:text-base font-bold uppercase tracking-wide shadow-sm">
                Non-Veg Pickles &ndash; 6 Varieties
              </div>
              <ul className="mt-4 space-y-2 text-sm font-medium text-brown">
                {NON_VEG_PICKLE_VARIETIES.map((item) => (
                  <li key={item} className="hover:text-maroon transition-colors">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Podis – 10 Varieties */}
            <div className="flex flex-col items-center text-center md:pl-6 pt-4 md:pt-0 border-t md:border-t-0 border-gold/35">
              <div className="w-full max-w-xs px-4 py-1.5 rounded-full bg-maroon text-gold-light border border-gold/70 font-display text-sm sm:text-base font-bold uppercase tracking-wide shadow-sm">
                Podis &ndash; 10 Varieties
              </div>
              <ul className="mt-4 space-y-1.5 text-sm font-medium text-brown">
                {PODI_VARIETIES.map((item, idx) => (
                  <li key={`${item}-${idx}`} className="hover:text-maroon transition-colors">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Special Delivery Highlight Strip */}
          <div className="px-4 pb-6 flex justify-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 px-6 py-3 rounded-2xl bg-gradient-to-r from-gold-pale via-gold-light/85 to-gold-pale border border-gold-dark/50 text-brown text-center shadow-sm">
              <span className="inline-flex items-center gap-2 font-display font-bold text-sm sm:text-base text-maroon-dark">
                <Clock className="w-4 h-4 text-maroon shrink-0" />
                Our Specials Delivered in 2 Days.
              </span>
              <span className="hidden sm:inline text-gold-dark">&bull;</span>
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brown">
                <Truck className="w-4 h-4 text-maroon shrink-0" />
                After Order &ndash; Pickup Available / Home Delivery.
              </span>
            </div>
          </div>
        </motion.div>

        {/* Ornamental Separator */}
        <div className="mt-7 flex items-center justify-center">
          <OrnamentalDivider />
        </div>

        {/* Catering Capacity & Prominent WhatsApp CTA */}
        <motion.div
          {...fadeProps(0.25)}
          className="mt-5 flex flex-col items-center text-center gap-4"
        >
          <div className="inline-flex items-center gap-3 px-7 sm:px-10 py-3 rounded-full bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark border-2 border-gold shadow-heritage">
            <Sparkles className="w-4 h-4 text-gold-light shrink-0" />
            <span className="font-display text-lg sm:text-2xl font-bold text-gold-light">
              Catering Up to 50 to 100 Members.
            </span>
            <Sparkles className="w-4 h-4 text-gold-light shrink-0" />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-1">
            <div className="px-6 py-2.5 rounded-full bg-maroon-dark text-cream border border-gold/80 font-display text-lg sm:text-xl font-bold tracking-wide shadow">
              Book Your Catering Today!
            </div>

            <MagneticButton>
              <a
                href={buildCateringWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg border-2 border-emerald-300/60 transition-all active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5" />
                Book on WhatsApp ({BRAND_INFO.phoneDisplay})
              </a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Contact Info Footer Strip */}
      <div className="relative z-10 bg-maroon text-cream border-t-2 border-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium">
          <a
            href={buildCateringWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-gold-light transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              WhatsApp: <strong className="text-gold-light">{BRAND_INFO.phoneDisplay}</strong>
            </span>
          </a>

          <span className="hidden sm:inline text-gold/60">&bull;</span>

          <a
            href={`mailto:${BRAND_INFO.email}`}
            className="inline-flex items-center gap-2 hover:text-gold-light transition-colors break-all"
          >
            <Mail className="w-4 h-4 text-gold-light shrink-0" />
            <span>Email: {BRAND_INFO.email}</span>
          </a>

          <span className="hidden sm:inline text-gold/60">&bull;</span>

          <span className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gold-light shrink-0" />
            <span>Location: {BRAND_INFO.location}</span>
          </span>
        </div>
      </div>

      {/* Bottom Traditional Red & Gold Floral Border */}
      <div className="andhra-floral-strip w-full" aria-hidden="true" />
    </section>
  );
}
