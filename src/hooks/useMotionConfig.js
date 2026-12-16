import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Provides responsive and accessibility-aware motion flags so
 * 3D tilts, magnetic pulls, and heavy scrub parallax automatically
 * simplify on touch/mobile devices or when prefers-reduced-motion is enabled.
 */
export function useMotionConfig() {
  const prefersReduced = useReducedMotion();
  const [isDesktopInteractive, setIsDesktopInteractive] = useState(false);

  useEffect(() => {
    const check = () => {
      const finePointer = window.matchMedia?.('(pointer: fine)')?.matches ?? false;
      const wide = window.innerWidth >= 768;
      setIsDesktopInteractive(finePointer && wide && !prefersReduced);
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, [prefersReduced]);

  return {
    prefersReduced: Boolean(prefersReduced),
    enableComplexMotion: isDesktopInteractive,
  };
}
