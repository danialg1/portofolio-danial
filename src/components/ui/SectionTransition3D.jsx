import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Editorial stacking & depth-recede section transition inspired by iqmal.dev.
 * Entering sections glide up and lock into focus; outgoing sections gently recede in depth.
 */
const SectionTransition3D = ({ children, direction = 'center', className = '' }) => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  // Smooth editorial glide-in (0 -> 0.2), full focus (0.2 -> 0.78), depth-recede exit (0.78 -> 1)
  const opacity = useTransform(smoothProgress, [0, 0.14, 0.82, 1], [0.15, 1, 1, 0.25]);
  const scale = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.92, 1, 1, 0.93]);
  const y = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [72, 0, 0, -48]);
  const rotateX = useTransform(smoothProgress, [0, 0.22, 0.78, 1], [6, 0, 0, -4]);

  const tiltSign = direction === 'left' ? -1 : direction === 'right' ? 1 : 0;
  const rotateY = useTransform(
    smoothProgress,
    [0, 0.22, 0.78, 1],
    [tiltSign * 3, 0, 0, tiltSign * -2.5]
  );

  return (
    <div ref={containerRef} style={{ perspective: 1600 }} className={`relative ${className}`}>
      {/* Animated Editorial Hairline Divider */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-5xl h-px bg-gradient-to-r from-transparent via-zinc-300 dark:via-zinc-700/70 to-transparent"
      />

      <motion.div
        style={{
          opacity,
          scale,
          y,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default SectionTransition3D;
