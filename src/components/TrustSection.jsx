import React from 'react';
import { motion } from 'framer-motion';
import { Award, ChefHat, Leaf, Sparkles } from 'lucide-react';
import OrnamentalDivider from './OrnamentalDivider';
import ScrollReveal from './motion/ScrollReveal';
import { useMotionConfig } from '../hooks/useMotionConfig';

const PILLARS = [
  {
    icon: ChefHat,
    title: '100% Homemade',
    description:
      'Handcrafted in small home-kitchen batches with authentic family techniques — never mass-manufactured.',
  },
  {
    icon: Award,
    title: 'Authentic Andhra Taste',
    description:
      'True regional spice blends inspired by coastal Andhra & Konaseema kitchens using Guntur chillies and gingelly oil.',
  },
  {
    icon: Sparkles,
    title: 'Freshly Prepared',
    description:
      'Podis roasted & ground fresh weekly, and Non-Veg Special pickles prepared fresh against your order.',
  },
  {
    icon: Leaf,
    title: 'No Artificial Preservatives',
    description:
      'Zero synthetic colours, zero chemical preservatives — preserved naturally through traditional sun-curing, oil, and spice.',
  },
];

export default function TrustSection() {
  const { prefersReduced } = useMotionConfig();

  return (
    <section className="py-20 bg-cream-light border-b border-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal from="bottom" className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark">
            Our Kitchen Promise
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-maroon">
            Crafted with Purity &amp; Heritage
          </h2>
          <OrnamentalDivider className="mt-5" />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-2xl bg-white border border-gold/45 p-7 text-center shadow-card hover:shadow-gold hover:border-gold transition-all hover:-translate-y-1"
              >
                <div className="mx-auto w-14 h-14 rounded-2xl bg-maroon text-gold-light flex items-center justify-center border border-gold/60 shadow-sm group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-brown">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-brown-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
