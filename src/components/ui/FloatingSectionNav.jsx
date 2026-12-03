import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const SECTIONS = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'education', label: 'Pendidikan' },
  { id: 'projects', label: 'Proyek' },
  { id: 'stack', label: 'Tech & Certs' },
  { id: 'github', label: 'GitHub' },
  { id: 'pontianak', label: 'Pontianak 3D' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'contact', label: 'Kontak' },
];

const FloatingSectionNav = () => {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.4;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollMid) {
          setActiveId(SECTIONS[i].id);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Section quick navigation"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-3"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={sec.label}
            className="group flex items-center gap-3 py-0.5"
          >
            <span
              className={`text-[11px] font-mono tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md transition-all duration-300 ${
                isActive
                  ? 'opacity-100 translate-x-0 bg-orange-500/15 border-orange-500/40 text-orange-400 font-bold'
                  : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-zinc-900/80 border-zinc-700/60 text-zinc-300'
              }`}
            >
              {sec.label}
            </span>
            <motion.span
              animate={{
                scale: isActive ? 1.45 : 1,
                backgroundColor: isActive ? '#f97316' : 'rgba(161, 161, 170, 0.45)',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`block w-2.5 h-2.5 rounded-full transition-shadow ${
                isActive ? 'shadow-[0_0_12px_rgba(249,115,22,0.8)]' : 'group-hover:bg-orange-400'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
};

export default FloatingSectionNav;
