import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useMotionConfig } from '../../hooks/useMotionConfig';

/**
 * Magnetic CTA button wrapper (active on desktop fine-pointer devices only).
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  ...props
}) {
  const ref = useRef(null);
  const { enableComplexMotion } = useMotionConfig();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!enableComplexMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={enableComplexMotion ? { x: offset.x, y: offset.y } : { x: 0, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.4 }}
      className={`inline-block ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
