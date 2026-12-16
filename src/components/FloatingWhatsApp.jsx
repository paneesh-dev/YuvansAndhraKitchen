import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { useMotionConfig } from '../hooks/useMotionConfig';

export default function FloatingWhatsApp() {
  const { prefersReduced } = useMotionConfig();

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Subtle Pulse Halo */}
      {!prefersReduced && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0, 0.55] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-emerald-500/45 pointer-events-none"
        />
      )}

      <a
        href={buildGeneralWhatsAppUrl(
          "Hello! I would like to order homemade pickles and podis from Yuvan's Andhra Kitchen."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order Homemade Pickles on WhatsApp"
        className="relative group flex items-center gap-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white pl-4 pr-3 py-2.5 shadow-2xl border-2 border-white/85 transition-all hover:scale-105 active:scale-95"
      >
        <span className="hidden sm:inline text-xs font-bold tracking-wide">
          Order Homemade Pickles
        </span>
        <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
          <MessageCircle className="w-5 h-5 fill-current" />
        </span>
      </a>
    </div>
  );
}
