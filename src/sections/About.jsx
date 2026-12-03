import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle2, FolderCheck, Smile, Code2, ArrowUpRight, MessageSquare } from 'lucide-react';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';

const About = ({ t }) => {
  const portraitRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 160, y: 180, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = portraitRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursor({ x, y, active: true });
    setTilt({
      rx: -((y / rect.height) - 0.5) * 14,
      ry: ((x / rect.width) - 0.5) * 14,
    });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };
  const statsData = [
    { target: 6, suffix: t.about.year, label: 'Video Editing', img: '/video.jpg' },
    { target: 3, suffix: t.about.year, label: 'Web Programming', img: '/web.jpg' },
    { target: 1, suffix: t.about.year, label: 'Cyber Security', img: '/cyber.jpeg' }
  ];

  const miniStats = [
    { target: 5, suffix: '+', label: t.about.completedProjects, icon: FolderCheck },
    { target: 90, suffix: '%', label: t.about.satisfiedClients, icon: Smile }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-zinc-50/80 dark:bg-[#070a12]/80 backdrop-blur-[2px] relative overflow-hidden">
      {/* Subtle Cosmic Ambient Glows */}
      <div className="absolute -left-24 top-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-24 bottom-1/3 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-orange-500 font-bold tracking-widest uppercase mb-2">{t.about.title}</p>
          <h2 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white">
            {t.about.subtitle}
          </h2>
        </motion.div>

        {/* 3-Column Editorial About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Intro & Primary CTA */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 space-y-6 text-center lg:text-left"
          >
            <div className="space-y-1">
              <p className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                Hi, I&apos;m
              </p>
              <h3 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white leading-[1.1] tracking-tight">
                Danial
                <span className="block">Gibran</span>
              </h3>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-orange-500/25 transition-all hover:scale-105 active:scale-95"
              >
                <MessageSquare size={18} />
                <span>{t.hero?.btnContact || 'Hubungi Saya'}</span>
              </a>
              <a
                href="/CV_Danial_Gibran.pdf"
                download="CV_Danial_Gibran.pdf"
                className="inline-flex items-center gap-2 bg-zinc-200/80 dark:bg-zinc-900/90 hover:bg-zinc-300 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700 px-5 py-3 rounded-xl font-bold transition-all"
              >
                <Download size={17} />
                <span>{t.about.cv}</span>
              </a>
            </div>
          </motion.div>

          {/* Center Column: Interactive 3D Spider-Man Cursor-Reveal Portrait */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ perspective: 1000 }}
            className="lg:col-span-4 flex justify-center items-center"
          >
            <div
              ref={portraitRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: cursor.active ? 'transform 0.08s ease-out' : 'transform 0.5s ease-out',
              }}
              className="relative w-[290px] h-[380px] md:w-[340px] md:h-[440px] cursor-crosshair select-none"
            >
              <img 
                src="/profil_cutout.png" 
                alt="Danial Gibran" 
                loading="lazy"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)] pointer-events-none"
              />
              <img
                src="/profil_spiderman_cutout.png"
                alt="Danial Gibran Spider-Man"
                loading="lazy"
                style={{
                  opacity: cursor.active ? 1 : 0,
                  WebkitMaskImage: `radial-gradient(circle 95px at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 100%)`,
                  maskImage: `radial-gradient(circle 95px at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 100%)`,
                  transition: 'opacity 0.2s ease',
                }}
                className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
              />
              {cursor.active && (
                <div
                  style={{
                    left: cursor.x,
                    top: cursor.y,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="absolute w-44 h-44 rounded-full pointer-events-none border border-red-500/45 shadow-[0_0_35px_rgba(239,68,68,0.45)] mix-blend-screen"
                />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070a12] via-[#070a12]/60 to-transparent" />
            </div>
          </motion.div>

          {/* Right Column: Bio & View Projects CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 space-y-5"
          >
            <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {t.about.p1}
            </p>
            <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.about.p2}
            </p>
            
            <ul className="space-y-2.5 pt-1">
              <li className="flex items-center space-x-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="text-orange-500 shrink-0" size={18} />
                <span>Web Penetration Testing</span>
              </li>
              <li className="flex items-center space-x-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="text-orange-500 shrink-0" size={18} />
                <span>Secure API Development</span>
              </li>
              <li className="flex items-center space-x-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="text-orange-500 shrink-0" size={18} />
                <span>Modern Frontend Architecture</span>
              </li>
            </ul>

            <div className="pt-2">
              <a 
                href="#projects" 
                className="inline-flex items-center gap-2 bg-zinc-900/90 dark:bg-zinc-900/80 border border-zinc-700/80 hover:border-orange-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all hover:shadow-lg hover:shadow-orange-500/15"
              >
                <Code2 size={16} className="text-orange-400" />
                <span>{t.hero?.btnProject || 'Lihat Projek'}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>

        </div>

        {/* Experience Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-32 mb-12"
        >
          <p className="text-orange-500 font-bold tracking-widest uppercase mb-3">
            {t.about.careerTitle}
          </p>
          <h3 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white mb-6">
            {t.about.careerSubtitle}
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
            {t.about.careerDesc}
          </p>
        </motion.div>

        {/* Experience Image Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {statsData.map((stat, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="group relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 hover:-translate-y-4"
            >
              {/* Top Banner Image */}
              <div className="w-full h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:opacity-0 transition-opacity duration-500 z-10"></div>
                <img src={stat.img} alt={stat.label} loading="lazy" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              </div>
              
              {/* Bottom Content */}
              <div className="p-8 relative z-20 bg-white dark:bg-zinc-900 -mt-8 rounded-t-[2.5rem] flex flex-col items-center text-center">
                <div className="text-4xl lg:text-5xl font-black text-orange-500 mb-2 flex items-baseline">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 font-black text-lg uppercase tracking-widest">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mini Stats (Pill Shaped) */}
        <div className="flex flex-wrap justify-center gap-6 mt-10">
          {miniStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 + 0.4, duration: 0.6 }}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full px-8 py-5 flex items-center space-x-6 shadow-sm hover:shadow-xl hover:border-orange-500/50 hover:-translate-y-2 transition-all duration-500 w-full sm:w-auto justify-center"
              >
                <div className="p-4 bg-orange-500/10 text-orange-500 rounded-full shrink-0">
                   <Icon size={28} strokeWidth={2.5} />
                </div>
                <div className="text-left">
                  <div className="text-3xl font-black text-zinc-900 dark:text-white mb-1 leading-none">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  </div>
                  <p className="text-zinc-500 dark:text-zinc-400 font-bold text-xs uppercase tracking-widest">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
