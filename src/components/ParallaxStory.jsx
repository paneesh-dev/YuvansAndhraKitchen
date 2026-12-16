import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { CheckCircle2, HeartHandshake } from 'lucide-react';
import OrnamentalDivider from './OrnamentalDivider';
import ScrollReveal from './motion/ScrollReveal';
import { useMotionConfig } from '../hooks/useMotionConfig';

gsap.registerPlugin(ScrollTrigger);

const STORY_HIGHLIGHTS = [
  'Authentic Andhra & Konaseema heirloom family recipes',
  'Handpicked sun-dried Guntur chillies & cold-pressed sesame oil',
  'Slow-roasted homemade spice blends ground in small batches',
  'Prepared hygienically in our home kitchen with love & care',
];

const STORY_HEADLINE_WORDS = ['Every', 'Jar', 'Has', 'a', 'Story.'];

export default function ParallaxStory() {
  const sectionRef = useRef(null);
  const bgPhotoRef = useRef(null);
  const fgBowlRef = useRef(null);
  const { enableComplexMotion, prefersReduced } = useMotionConfig();

  useEffect(() => {
    if (!enableComplexMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgPhotoRef.current) {
        gsap.fromTo(
          bgPhotoRef.current,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      if (fgBowlRef.current) {
        gsap.fromTo(
          fgBowlRef.current,
          { y: 28 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [enableComplexMotion]);

  return (
    <section
      id="our-story"
      ref={sectionRef}
      className="relative py-24 sm:py-28 bg-parchment border-b border-gold/30 overflow-hidden"
    >
      {/* Subtle Side Gold Ornaments */}
      <ScrollReveal
        from="left"
        className="hidden xl:block absolute bottom-14 left-6 w-20 h-20 border-b-2 border-l-2 border-gold/45 rounded-bl-3xl pointer-events-none"
      />
      <ScrollReveal
        from="right"
        className="hidden xl:block absolute top-14 right-6 w-20 h-20 border-t-2 border-r-2 border-gold/45 rounded-tr-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Multi-Layer Parallax Kitchen & Foreground Bowl */}
          <div className="lg:col-span-6 relative pb-8 sm:pb-10">
            <div className="relative rounded-3xl overflow-hidden gold-frame bg-white p-2 sm:p-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  ref={bgPhotoRef}
                  src="/images/our-story-kitchen.jpg"
                  alt="Traditional Andhra spice preparation with ceramic bharani jars and stone mortar"
                  loading="lazy"
                  className="w-full h-[115%] -mt-[7%] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown/55 via-transparent to-transparent" />
              </div>
            </div>

            {/* Foreground Floating Pickle Bowl Moving at Distinct Parallax Speed */}
            <div
              ref={fgBowlRef}
              className="hidden sm:flex items-center gap-3 absolute -bottom-2 -right-2 lg:-right-6 rounded-2xl bg-maroon text-cream p-3 pr-5 border-2 border-gold/75 shadow-2xl max-w-xs"
            >
              <img
                src="/images/pickles/mango-avakaya.jpg"
                alt="Freshly Prepared Avakaya"
                className="w-16 h-16 rounded-xl object-cover border border-gold/60 shrink-0"
              />
              <div>
                <p className="font-display font-bold text-sm text-gold-light">
                  Traditional Taste. Homemade Love.
                </p>
                <p className="text-[11px] text-cream/85 mt-0.5 flex items-center gap-1">
                  <HeartHandshake className="w-3.5 h-3.5 text-gold-light" />
                  Small-batch heritage craft
                </p>
              </div>
            </div>

            {/* Floating Decorative Curry Leaf Accent */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                animate={{ y: [-5, 6, -5], rotate: [-4, 4, -4] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-4 -left-4 w-12 h-12 rounded-full bg-cream border border-gold shadow-gold items-center justify-center"
              >
                <span className="text-maroon font-serif font-bold text-lg">✦</span>
              </motion.div>
            )}
          </div>

          {/* Right Column: Staggered Heading & Story */}
          <div className="lg:col-span-6">
            <ScrollReveal from="bottom">
              <span className="inline-block px-4 py-1 rounded-full bg-maroon/10 text-maroon text-xs font-bold uppercase tracking-[0.2em] border border-maroon/25 mb-4">
                Our Story
              </span>
            </ScrollReveal>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon leading-tight">
              {STORY_HEADLINE_WORDS.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`inline-block mr-[0.26em] ${
                    idx >= 3 ? 'text-burgundy italic font-semibold' : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h2>

            <OrnamentalDivider className="!justify-start mt-5 mb-6" />

            <ScrollReveal from="bottom" delay={0.1}>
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
            </ScrollReveal>

            <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STORY_HIGHLIGHTS.map((point, idx) => (
                <motion.li
                  key={point}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.07 }}
                  className="flex items-start gap-2.5 text-sm font-medium text-brown bg-white/80 border border-gold/40 rounded-xl p-3 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
