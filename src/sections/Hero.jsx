import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Activity, GraduationCap, BookOpen, MapPin } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../components/icons';
import { TerminalText } from '../components/ui/TerminalText';

const DISCIPLINES = ['Cyber Security', 'Fullstack Dev', 'Flutter', 'UI/UX', 'Video Editing'];

const GREETINGS = [
  { region: 'PONTIANAK', text: "Assalamu'alaikum, Selamat Datang!" },
  { region: 'ARAB', text: 'أهلاً وسهلاً بكم في معرض أعمالي' },
  { region: 'INDONESIA', text: 'Halo, Selamat Datang di Portofolio Saya!' },
  { region: 'ENGLISH', text: 'Hello, Welcome to My Portfolio!' },
];

const NAME_STYLES = [
  { label: 'Aref Ruqaa', text: 'دانيال جبران', font: "'Aref Ruqaa', serif", dir: 'rtl' },
  { label: 'Inter Display', text: 'Danial Gibran', font: "'Inter', sans-serif", dir: 'ltr' },
];

const Hero = ({ t }) => {
  const cardRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 170, y: 200, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [activeDiscipline, setActiveDiscipline] = useState(1);

  // Typewriter state for Multilingual Greeting
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [typedGreeting, setTypedGreeting] = useState('');
  const [isDeletingGreeting, setIsDeletingGreeting] = useState(false);

  // Typewriter + Selection Sweep state for Designer Name Pill
  const [nameIdx, setNameIdx] = useState(0);
  const [typedName, setTypedName] = useState('');
  const [namePhase, setNamePhase] = useState('typing'); // 'typing' | 'selected' | 'deleting'

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveDiscipline((prev) => (prev + 1) % DISCIPLINES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  // Typewriter loop for Greeting
  useEffect(() => {
    const fullText = GREETINGS[greetingIdx].text;
    let timeout;

    if (!isDeletingGreeting) {
      if (typedGreeting.length < fullText.length) {
        timeout = setTimeout(() => {
          setTypedGreeting(fullText.slice(0, typedGreeting.length + 1));
        }, 45);
      } else {
        timeout = setTimeout(() => setIsDeletingGreeting(true), 2000);
      }
    } else {
      if (typedGreeting.length > 0) {
        timeout = setTimeout(() => {
          setTypedGreeting(fullText.slice(0, typedGreeting.length - 1));
        }, 25);
      } else {
        setIsDeletingGreeting(false);
        setGreetingIdx((prev) => (prev + 1) % GREETINGS.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [typedGreeting, isDeletingGreeting, greetingIdx]);

  // Typewriter + Selection Sweep loop for Arabic/Display Name
  useEffect(() => {
    const current = NAME_STYLES[nameIdx].text;
    let timeout;

    if (namePhase === 'typing') {
      if (typedName.length < current.length) {
        timeout = setTimeout(() => {
          setTypedName(current.slice(0, typedName.length + 1));
        }, 85);
      } else {
        timeout = setTimeout(() => setNamePhase('selected'), 350);
      }
    } else if (namePhase === 'selected') {
      timeout = setTimeout(() => setNamePhase('deleting'), 2400);
    } else if (namePhase === 'deleting') {
      if (typedName.length > 0) {
        timeout = setTimeout(() => {
          setTypedName(current.slice(0, typedName.length - 1));
        }, 45);
      } else {
        setNameIdx((prev) => (prev + 1) % NAME_STYLES.length);
        setNamePhase('typing');
      }
    }
    return () => clearTimeout(timeout);
  }, [typedName, namePhase, nameIdx]);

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
          {/* Animated Typewriter Multilingual Greeting Line */}
          <div className="flex items-center gap-3 text-xs sm:text-sm min-h-[28px]">
            <span className="w-8 h-px bg-zinc-400 dark:bg-zinc-600 shrink-0" />
            <div className="flex items-center gap-2.5 flex-wrap">
              <AnimatePresence mode="wait">
                <motion.span
                  key={GREETINGS[greetingIdx].region}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="font-mono text-[11px] tracking-[0.22em] text-orange-500 uppercase font-bold"
                >
                  {GREETINGS[greetingIdx].region}
                </motion.span>
              </AnimatePresence>
              <span className="text-zinc-400 dark:text-zinc-600 font-mono">//</span>
              <span className="font-medium text-zinc-800 dark:text-zinc-200 inline-flex items-center">
                {typedGreeting}
                <span className="inline-block w-[2px] h-4 bg-orange-500 ml-1 animate-pulse" />
              </span>
            </div>
          </div>

          {/* Animated Designer Toolbar Pill & Selection-Sweep Calligraphy Name */}
          <div className="flex flex-col items-start gap-2.5 min-h-[96px]">
            <AnimatePresence>
              {namePhase === 'selected' && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 dark:bg-zinc-800/95 text-white text-[11px] font-mono border border-zinc-700/70 shadow-md"
                >
                  <span>{NAME_STYLES[nameIdx].label}</span>
                  <span className="text-zinc-500">|</span>
                  <span className="font-bold">B</span>
                  <span className="italic font-serif">I</span>
                  <span className="text-zinc-500">|</span>
                  <span className="text-emerald-400">Selected ✓</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-xl overflow-hidden">
              {/* Animated Selection Highlight Sweep */}
              <motion.div
                initial={false}
                animate={{
                  scaleX: namePhase === 'selected' ? 1 : 0,
                  opacity: namePhase === 'selected' ? 1 : 0,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: NAME_STYLES[nameIdx].dir === 'rtl' ? 1 : 0 }}
                className="absolute inset-0 bg-zinc-900 dark:bg-zinc-100 rounded-xl z-0"
              />
              <span
                dir={NAME_STYLES[nameIdx].dir}
                style={{ fontFamily: NAME_STYLES[nameIdx].font }}
                className={`relative z-10 text-2xl sm:text-3xl font-bold tracking-normal leading-snug transition-colors duration-300 ${
                  namePhase === 'selected'
                    ? 'text-white dark:text-zinc-950'
                    : 'text-zinc-900 dark:text-white'
                }`}
              >
                {typedName}
              </span>
              <span className="relative z-10 w-[2px] h-7 bg-orange-500 animate-pulse rounded-full" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tight leading-tight">
            Danial <span className="text-zinc-400 dark:text-zinc-500 font-normal">Gibran.</span>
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

          {/* Code Snippet Identity Block (Light & Dark Adaptive) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800/90 bg-white/85 dark:bg-zinc-900/75 backdrop-blur-md p-4 shadow-sm font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto"
          >
            <div className="space-y-0.5 text-zinc-700 dark:text-zinc-300">
              <p><span className="text-zinc-400 dark:text-zinc-600 select-none mr-3">01</span><span className="text-purple-600 dark:text-purple-400">const</span> <span className="text-sky-600 dark:text-cyan-400">danial</span> = {'{'}</p>
              <p><span className="text-zinc-400 dark:text-zinc-600 select-none mr-3">02</span>  <span className="text-zinc-500 dark:text-zinc-400">madrasah</span>: <span className="text-emerald-600 dark:text-emerald-400">&quot;MAS Al-Fatah Singkawang&quot;</span>,</p>
              <p><span className="text-zinc-400 dark:text-zinc-600 select-none mr-3">03</span>  <span className="text-zinc-500 dark:text-zinc-400">kampus</span>: <span className="text-emerald-600 dark:text-emerald-400">&quot;Univ. Bina Sarana Informatika&quot;</span>,</p>
              <p><span className="text-zinc-400 dark:text-zinc-600 select-none mr-3">04</span>  <span className="text-zinc-500 dark:text-zinc-400">prodi</span>: <span className="text-emerald-600 dark:text-emerald-400">&quot;S1 Informatika&quot;</span>,</p>
              <p><span className="text-zinc-400 dark:text-zinc-600 select-none mr-3">05</span>  <span className="text-zinc-500 dark:text-zinc-400">bidang</span>: [<span className="text-amber-600 dark:text-amber-400">&quot;Cyber Security&quot;</span>, <span className="text-amber-600 dark:text-amber-400">&quot;Fullstack&quot;</span>, <span className="text-amber-600 dark:text-amber-400">&quot;Video&quot;</span>],</p>
              <p><span className="text-zinc-400 dark:text-zinc-600 select-none mr-3">06</span>  <span className="text-zinc-500 dark:text-zinc-400">karya</span>: <span className="text-orange-600 dark:text-orange-400">craft</span>(<span className="text-emerald-600 dark:text-emerald-400">&quot;Portofolio&quot;</span>)</p>
              <p><span className="text-zinc-400 dark:text-zinc-600 select-none mr-3">07</span>{'};'}</p>
            </div>
          </motion.div>
          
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

        {/* Right Content - IDENTITY_PROFILE.SYS Card with 3D Spider-Man Reveal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ perspective: 1100 }}
          className="relative flex justify-center lg:justify-end items-center"
        >
          {/* Ambient Glow behind Card */}
          <div className="absolute -inset-6 bg-gradient-to-tr from-orange-500/20 via-amber-500/10 to-cyan-500/15 rounded-[3rem] blur-3xl pointer-events-none" />

          {/* IDENTITY_PROFILE.SYS Card */}
          <div className="relative z-20 w-full max-w-[410px] rounded-3xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-zinc-900/90 backdrop-blur-xl shadow-2xl overflow-hidden transition-colors duration-300">
            
            {/* Card Top System Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/80 dark:bg-zinc-950/60">
              <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                IDENTITY_PROFILE.SYS
              </span>
              <Activity size={16} className="text-orange-500 animate-pulse" />
            </div>

            {/* Dark Portrait Frame with Floating Discipline Pills & Spider-Man Reveal */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `rotateX(${tilt.rx * 0.45}deg) rotateY(${tilt.ry * 0.45}deg)`,
                transition: cursor.active ? 'transform 0.08s ease-out' : 'transform 0.5s ease-out',
              }}
              className="relative h-[320px] sm:h-[345px] bg-gradient-to-b from-zinc-900 via-[#0a0d16] to-black overflow-hidden cursor-crosshair select-none"
            >
              {/* Subtle Radial Spotlight inside Portrait Frame */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(249,115,22,0.16),transparent_60%)] pointer-events-none" />

              {/* Left Floating Discipline Pills */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2">
                {DISCIPLINES.map((item, idx) => {
                  const isActive = activeDiscipline === idx;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setActiveDiscipline(idx)}
                      className={`text-left px-3 py-1 rounded-full text-[11px] font-semibold transition-all duration-300 backdrop-blur-md border ${
                        isActive
                          ? 'bg-white text-zinc-950 border-white shadow-lg scale-105'
                          : 'bg-zinc-900/75 text-zinc-400 border-zinc-700/60 hover:text-zinc-200'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              {/* Cutout Normal Photo (aligned to right/center-right) */}
              <img 
                src="/profil_cutout.png" 
                alt="Danial Gibran - Profile Photo" 
                fetchPriority="high"
                decoding="async"
                className="absolute right-1 sm:right-3 bottom-0 h-[96%] w-auto object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.75)] pointer-events-none"
              />

              {/* Spider-Man Tactical Suit Reveal Layer (follows cursor) */}
              <img
                src="/profil_spiderman_cutout.png"
                alt="Danial Gibran - Spider-Man Mode"
                decoding="async"
                style={{
                  opacity: cursor.active ? 1 : 0,
                  WebkitMaskImage: `radial-gradient(circle 90px at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 100%)`,
                  maskImage: `radial-gradient(circle 90px at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 100%)`,
                  transition: 'opacity 0.2s ease',
                }}
                className="absolute right-1 sm:right-3 bottom-0 h-[96%] w-auto object-contain object-bottom pointer-events-none"
              />

              {/* Glowing Spider-Sense Cursor Aura */}
              {cursor.active && (
                <div
                  style={{
                    left: cursor.x,
                    top: cursor.y,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="absolute w-40 h-40 rounded-full pointer-events-none border border-red-500/50 shadow-[0_0_32px_rgba(239,68,68,0.45)] mix-blend-screen z-20"
                />
              )}

              {/* Bottom Overlay Signature */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/95 via-black/55 to-transparent flex items-end justify-between px-4 pb-3 z-30">
                <span className="text-[10px] font-mono text-zinc-400">
                  🕷️ Hover foto
                </span>
                <div className="text-right">
                  <p className="text-white font-bold text-base leading-tight">Danial Gibran</p>
                  <p className="text-[11px] text-zinc-300/80">Code Logic &amp; Cyber Security</p>
                </div>
              </div>
            </div>

            {/* Bottom Info Cards (Light & Dark Adaptive) */}
            <div className="p-4 space-y-2.5 bg-zinc-50/70 dark:bg-zinc-950/60">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800/80">
                <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                  <BookOpen size={15} />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                    Pendidikan Madrasah
                  </p>
                  <p className="text-xs font-bold text-zinc-800 dark:text-zinc-100 truncate">
                    MAS Al-Fatah Singkawang
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800/80">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center shrink-0">
                  <GraduationCap size={15} />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                    Pendidikan Formal
                  </p>
                  <p className="text-xs font-bold text-zinc-800 dark:text-zinc-100 truncate">
                    Universitas Bina Sarana Informatika — Informatika
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800/80 text-xs">
                <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
                  <MapPin size={14} className="text-orange-500" />
                  <span className="font-medium">Pontianak, Kalimantan Barat</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              </div>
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

      {/* Editorial Scroll Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down to About section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-30 text-zinc-400 hover:text-orange-500 transition-colors"
      >
        <div className="w-5 h-8 rounded-full border border-zinc-400/60 dark:border-zinc-600 flex justify-center pt-1.5">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-orange-500"
          />
        </div>
        <span className="text-[10px] font-mono tracking-[0.25em] uppercase">Scroll Down</span>
      </motion.a>
    </section>
  );
};

export default Hero;
