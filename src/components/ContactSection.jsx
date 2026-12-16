import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/products';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import OrnamentalDivider from './OrnamentalDivider';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white gold-frame p-8 sm:p-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              Get in Touch
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-maroon">
              Order Directly or Ask Us Anything
            </h2>
            <p className="mt-3 text-brown-muted">
              Have a custom spice preference, bulk family order, or festival gifting inquiry? Reach
              our Bengaluru kitchen directly on WhatsApp or email.
            </p>
            <OrnamentalDivider className="mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-cream-light border border-gold/50 p-6 flex flex-col items-center text-center hover:border-maroon hover:shadow-card transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow group-hover:scale-105 transition-transform">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-brown">
                Order on WhatsApp
              </h3>
              <p className="mt-1 text-sm font-semibold text-maroon">{BRAND_INFO.phoneDisplay}</p>
              <span className="mt-2 text-xs text-brown-muted">
                Tap to chat &amp; place instant orders
              </span>
            </a>

            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="group rounded-2xl bg-cream-light border border-gold/50 p-6 flex flex-col items-center text-center hover:border-maroon hover:shadow-card transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-maroon text-gold-light flex items-center justify-center shadow group-hover:scale-105 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-brown">Email Kitchen</h3>
              <p className="mt-1 text-sm font-semibold text-maroon break-all">
                {BRAND_INFO.email}
              </p>
              <span className="mt-2 text-xs text-brown-muted">
                Bulk, corporate &amp; custom enquiries
              </span>
            </a>

            <div className="rounded-2xl bg-cream-light border border-gold/50 p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-gold text-brown flex items-center justify-center shadow">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-brown">Kitchen Location</h3>
              <p className="mt-1 text-sm font-semibold text-maroon">{BRAND_INFO.location}</p>
              <span className="mt-2 text-xs text-brown-muted inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> {BRAND_INFO.phoneDisplay}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
