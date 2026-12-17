import React from 'react';
import AnimatedHero from '../components/AnimatedHero';
import CateringBanner from '../components/CateringBanner';
import RotatingProductShowcase from '../components/RotatingProductShowcase';
import CatalogSection from '../components/CatalogSection';
import ParallaxStory from '../components/ParallaxStory';
import TrustSection from '../components/TrustSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  return (
    <main>
      <AnimatedHero />
      <RotatingProductShowcase />
      <CatalogSection />
      <ParallaxStory />
      <TrustSection />
      <ContactSection />
      <CateringBanner />
    </main>
  );
}
