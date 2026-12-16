import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HeartHandshake } from 'lucide-react';
import OrnamentalDivider from './OrnamentalDivider';

const STORY_HIGHLIGHTS = [
  'Authentic Andhra & Konaseema heirloom family recipes',
  'Handpicked sun-dried Guntur chillies & cold-pressed sesame oil',
  'Slow-roasted homemade spice blends ground in small batches',
  'Prepared hygienically in our home kitchen with love & care',
];

export default function OurStorySection() {
  return (
    <section id="our-story" className="py-20 sm:py-24 bg-parchment border-b border-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Photography Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden gold-frame bg-white p-2 sm:p-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="/images/our-story-kitchen.jpg"
                  alt="Traditional Andhra spice preparation with ceramic bharani jars and stone mortar"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown/50 via-transparent to-transparent" />
              </div>

              {/* Heritage Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-xs rounded-2xl bg-maroon/95 backdrop-blur-md text-cream px-5 py-4 border border-gold/60 shadow-heritage">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-5 h-5 text-gold-light" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-gold-light">
                      From Our Home to Yours
                    </p>
                    <p className="text-xs text-cream/85 mt-0.5">
                      Preserving Telugu culinary heritage
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Storytelling Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-maroon/10 text-maroon text-xs font-bold uppercase tracking-[0.2em] border border-maroon/25 mb-4">
              Our Story
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon leading-tight">
              Traditional Taste.{' '}
              <span className="text-burgundy italic font-semibold">Homemade Love.</span>
            </h2>

            <OrnamentalDivider className="!justify-start mt-5 mb-6" />

            <div className="space-y-4 text-brown-muted text-base leading-relaxed">
              <p>
                In every Andhra household, a meal truly begins with the unmistakable aroma of
                steaming hot rice, a generous swirl of golden ghee, and a spoonful of freshly
                pounded podi or sun-cured avakaya. At{' '}
                <strong className="text-brown">Yuvan&apos;s Andhra Kitchen</strong>, we bring that
                warmth straight from our family kitchen in Bengaluru to your dining table.
              </p>
              <p>
                Every jar of pickle and every pack of podi is crafted in small batches using
                carefully selected regional ingredients — farm-sourced raw mangoes, sun-dried
                Guntur chillies, fragrant curry leaves, roasted lentils, and pure cold-pressed
                gingelly oil — blended in time-honoured spice proportions.
              </p>
              <p>
                We believe authentic regional flavours should never be rushed or diluted with
                artificial preservatives. From classic Avakaya and Gongura to our Konaseema
                Non-Veg Specials made fresh on your order, our passion is keeping true homemade
                Andhra food culture alive.
              </p>
            </div>

            <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STORY_HIGHLIGHTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-brown bg-white/75 border border-gold/35 rounded-xl p-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
