import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Wraps a portfolio section with scroll-linked 3D perspective entrance and exit animations.
 */
const SectionTransition3D = ({ children, direction = 'center', className = '' }) => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  // Dynamic 3D entrance (0 -> 0.25), steady focus (0.25 -> 0.75), subtle exit (0.75 -> 1)
  const opacity = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [0.25, 1, 1, 0.35]);
  const scale = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.93, 1, 1, 0.95]);
  const y = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [48, 0, 0, -32]);
  const rotateX = useTransform(smoothProgress, [0, 0.22, 0.78, 1], [7, 0, 0, -5]);

  const tiltSign = direction === 'left' ? -1 : direction === 'right' ? 1 : 0;
  const rotateY = useTransform(
    smoothProgress,
    [0, 0.22, 0.78, 1],
    [tiltSign * 4, 0, 0, tiltSign * -3]
  );

  return (
    <div ref={containerRef} style={{ perspective: 1400 }} className={`relative ${className}`}>
      {/* Subtle Animated Section Energy Divider */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="mx-auto max-w-4xl h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"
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
