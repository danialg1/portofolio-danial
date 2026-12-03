import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../components/icons';
import { TerminalText } from '../components/ui/TerminalText';

const Hero = ({ t }) => {
  const cardRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 170, y: 220, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ry = ((x / rect.width) - 0.5) * 16;
    const rx = -((y / rect.height) - 0.5) * 16;
    setCursor({ x, y, active: true });
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section id="home" className="relative pt-32 pb-20 px-6 min-h-screen flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full opacity-40 dark:opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.4) 0%, rgba(249,115,22,0) 70%)', willChange: 'transform' }} 
        />
        <motion.div 
          animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] -right-[10%] w-[30%] h-[50%] rounded-full opacity-40 dark:opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(251,146,60,0.4) 0%, rgba(251,146,60,0) 70%)', willChange: 'transform' }} 
        />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col space-y-6 relative z-30"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center space-x-2"
          >
            <span className="text-orange-500 font-bold">{t.hero.greeting}</span>
            <span className="text-2xl animate-bounce" style={{ animationDuration: '2s' }}>👋</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tight leading-tight">
            Danial Gibran
          </h1>
          
          <div className="text-xl md:text-2xl font-medium text-zinc-600 dark:text-zinc-400 flex flex-wrap items-center gap-2">
            <span>{t.hero.rolePrefix}</span>
            <TerminalText 
              texts={['Cyber Security', 'Fullstack Developer', 'IT Enthusiast']}
              typingSpeed={100}
              deletingSpeed={50}
              pauseDuration={2000}
              className="text-orange-500 font-bold border-b-2 border-orange-500"
            />
          </div>
          
          <p className="text-zinc-600 dark:text-zinc-400 max-w-lg leading-relaxed text-lg">
            {t.hero.desc}
          </p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects" 
              aria-label="View Projects"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-orange-500/30 flex items-center space-x-2 group"
            >
              <span>{t.hero.btnProject}</span>
              <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" aria-hidden="true" />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact" 
              aria-label="Contact Me"
              className="bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-zinc-200/20 dark:shadow-zinc-900/50"
            >
              {t.hero.btnContact}
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex items-center gap-6 pt-6"
          >
            <span className="text-sm font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Connect</span>
            <div className="h-px w-12 bg-zinc-300 dark:bg-zinc-700"></div>
            <a href="https://www.instagram.com/danial_g1bran/" aria-label="Instagram" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-pink-500 hover:-translate-y-2 hover:scale-125 hover:drop-shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-all duration-300">
              <InstagramIcon size={28} />
            </a>
            <a href="https://www.facebook.com/danial.gibran.03" aria-label="Facebook" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-blue-500 hover:-translate-y-2 hover:scale-125 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300">
              <FacebookIcon size={28} />
            </a>
            <a href="https://www.youtube.com/@suka_bola14" aria-label="YouTube" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-red-500 hover:-translate-y-2 hover:scale-125 hover:drop-shadow-[0_0_15px_rgba(239,68,68,0.5)] transition-all duration-300">
              <YoutubeIcon size={28} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content - 3D Interactive Spider-Man Reveal Profile */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ perspective: 1100 }}
          className="relative flex justify-center lg:justify-end items-center"
        >
          {/* Abstract Orange & Crimson 3D Glow Blob */}
          <div className="absolute w-[310px] h-[310px] md:w-[460px] md:h-[460px] blob-shape animate-blob opacity-70 dark:opacity-50 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.85) 25%, rgba(220,38,38,0.45) 65%, rgba(249,115,22,0) 100%)', willChange: 'transform, border-radius' }}></div>
          
          {/* 3D Tilt + Cursor-Reveal Spider-Man Portrait */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(12px)`,
              transition: cursor.active ? 'transform 0.08s ease-out' : 'transform 0.5s ease-out',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-[290px] h-[380px] md:w-[370px] md:h-[480px] z-20 cursor-crosshair select-none group"
          >
            {/* Base Normal Cutout Photo */}
            <img 
              src="/profil_cutout.png" 
              alt="Danial Gibran - Profile Photo" 
              fetchPriority="high"
              decoding="async"
              width="370"
              height="480"
              className="w-full h-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)] pointer-events-none"
            />

            {/* Spider-Man Tactical Suit Reveal Layer (follows cursor) */}
            <img
              src="/profil_spiderman_cutout.png"
              alt="Danial Gibran - Spider-Man Mode"
              decoding="async"
              width="370"
              height="480"
              style={{
                opacity: cursor.active ? 1 : 0,
                WebkitMaskImage: `radial-gradient(circle 105px at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 100%)`,
                maskImage: `radial-gradient(circle 105px at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 100%)`,
                transition: 'opacity 0.2s ease',
              }}
              className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
            />

            {/* Glowing Red/Cyan Spider-Sense Cursor Aura */}
            {cursor.active && (
              <div
                style={{
                  left: cursor.x,
                  top: cursor.y,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute w-48 h-48 rounded-full pointer-events-none border border-red-500/50 shadow-[0_0_40px_rgba(239,68,68,0.45)] mix-blend-screen"
              />
            )}

            {/* Subtle Bottom Fade & Interactive Hint */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06080f] via-[#06080f]/50 to-transparent pointer-events-none flex items-end justify-center pb-2">
              <span className="text-[11px] font-mono text-zinc-300/90 bg-zinc-900/80 backdrop-blur-md border border-zinc-700/60 px-3 py-1 rounded-full">
                🕷️ Hover badan untuk efek Spider-Man
              </span>
            </div>
          </div>

          {/* Floating Element */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute -bottom-6 -left-6 md:-left-12 bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-800 flex items-center space-x-4 z-30"
          >
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <div className="font-mono text-sm font-bold text-zinc-800 dark:text-zinc-200">System Secure</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
