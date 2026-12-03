import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroPreloader = () => {
  const [visible, setVisible] = useState(true);
  const [stage, setStage] = useState(1); // 1: Ahlan wa Sahlan, 2: Name + Selection Cursor Sweep

  useEffect(() => {
    const stageTimer = setTimeout(() => setStage(2), 1600);
    const exitTimer = setTimeout(() => setVisible(false), 4500);
    return () => {
      clearTimeout(stageTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white dark:bg-[#06080f] select-none pointer-events-auto overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {stage === 1 ? (
              <motion.div
                key="stage-1"
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -14, transition: { duration: 0.4 } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center px-6"
              >
                <span
                  dir="rtl"
                  style={{ fontFamily: "'Aref Ruqaa', serif" }}
                  className="text-5xl sm:text-7xl font-bold text-zinc-950 dark:text-white tracking-normal leading-relaxed"
                >
                  أَهْلًا وَسَهْلًا
                </span>
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-orange-500 to-transparent"
                />
              </motion.div>
            ) : (
              <motion.div
                key="stage-2"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16, transition: { duration: 0.35 } }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-4 px-6"
              >
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                  <span className="text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                    Danial Gibran
                  </span>

                  {/* Arabic Name with Animated Selection Highlight & Cursor */}
                  <div className="relative inline-flex items-center px-3 py-1">
                    {/* Selection Highlight Box Sweep */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.45, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                      style={{ originX: 1 }}
                      className="absolute inset-y-0 right-0 w-[62%] bg-zinc-950 dark:bg-white rounded-sm z-0"
                    />

                    {/* Arabic Calligraphy */}
                    <span
                      dir="rtl"
                      style={{ fontFamily: "'Aref Ruqaa', serif" }}
                      className="relative z-10 text-4xl sm:text-5xl font-bold text-zinc-950 dark:text-white leading-snug"
                    >
                      <span className="mix-blend-difference text-white">دانيال جبران</span>
                    </span>

                    {/* Animated Pointer Cursor sweeping across the Arabic text */}
                    <motion.div
                      initial={{ x: 55, y: 20, opacity: 0 }}
                      animate={{
                        x: [55, -20, -45],
                        y: [20, 12, 14],
                        opacity: [0, 1, 1],
                      }}
                      transition={{ delay: 0.35, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 bottom-0 z-20 pointer-events-none"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-zinc-950 dark:text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
                      >
                        <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.45.45 0 0 0 .32-.77L6.35 2.86a.45.45 0 0 0-.85.35Z" />
                      </svg>
                    </motion.div>
                  </div>
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="text-[11px] font-mono tracking-[0.28em] uppercase text-zinc-500 dark:text-zinc-400"
                >
                  Cyber Security • Fullstack Developer
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle Skip Intro Button */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 right-8 text-xs font-mono text-zinc-400 hover:text-orange-500 transition-colors"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroPreloader;
