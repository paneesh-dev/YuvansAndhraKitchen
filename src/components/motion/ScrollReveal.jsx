import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionConfig } from '../../hooks/useMotionConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger reveal container.
 * Animates GPU-friendly transform & opacity on scroll while respecting reduced motion.
 */
export default function ScrollReveal({
  children,
  from = 'bottom',
  delay = 0,
  duration = 0.75,
  className = '',
}) {
  const elRef = useRef(null);
  const { prefersReduced } = useMotionConfig();

  useEffect(() => {
    const el = elRef.current;
    if (!el || prefersReduced) return;

    const initial = { opacity: 0 };
    if (from === 'bottom') initial.y = 36;
    if (from === 'left') initial.x = -48;
    if (from === 'right') initial.x = 48;
    if (from === 'scale') initial.scale = 0.85;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        initial,
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, elRef);

    return () => ctx.revert();
  }, [from, delay, duration, prefersReduced]);

  return (
    <div ref={elRef} className={className}>
      {children}
    </div>
  );
}
