import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Languages, Plus, X, ArrowUpRight } from 'lucide-react';

const Navbar = ({ t, lang, setLang, theme, setTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const availableLangs = [
    { code: 'id', name: 'Indonesia', flag: '🇮🇩' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ms', name: 'Melayu', flag: '🇲🇾' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { num: '01', name: t.nav.home, href: '#home', aria: 'Navigate to Home' },
    { num: '02', name: t.nav.about, href: '#about', aria: 'Navigate to About' },
    { num: '03', name: t.education ? t.education.title.split(' ')[0] : 'Education', href: '#education', aria: 'Navigate to Education' },
    { num: '04', name: t.nav.projects, href: '#projects', aria: 'Navigate to Projects' },
    { num: '05', name: t.stack && t.stack.title ? t.stack.title.split(' ')[0] + ' & Certs' : 'Skills & Certs', href: '#stack', aria: 'Navigate to Skills and Certificates' },
    { num: '06', name: 'GitHub', href: '#github', aria: 'Navigate to GitHub & Contributions' },
    { num: '07', name: 'Pontianak 3D', href: '#pontianak', aria: 'Navigate to Pontianak 3D' },
    { num: '08', name: lang === 'id' || lang === 'ms' ? 'Ruang Dengar' : 'Music Room', href: '#music', aria: 'Navigate to Music Room' },
    { num: '09', name: t.nav.contact, href: '#contact', aria: 'Navigate to Contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Left: Monogram + DANIAL / PORTFOLIO Pill (iqmal.dev style) */}
          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-2.5 z-50 group"
          >
            <span className="w-9 h-9 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-serif italic font-bold text-base flex items-center justify-center shadow-md group-hover:bg-orange-500 dark:group-hover:bg-orange-500 dark:group-hover:text-white transition-colors">
              D
            </span>
            <span className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-700 dark:text-zinc-300 shadow-sm">
              DANIAL / PORTFOLIO
            </span>
          </a>

          {/* Right: Language, Theme & Single MENU + Pill */}
          <div className="flex items-center gap-2.5 z-50">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                onBlur={() => setTimeout(() => setLangDropdownOpen(false), 200)}
                aria-label="Toggle Language"
                className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-700 hover:text-orange-500 dark:text-zinc-300 transition-all bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md px-3 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 shadow-sm"
              >
                <Languages size={14} />
                <span className="uppercase">{lang}</span>
              </button>

              <div
                className={`absolute top-full right-0 mt-2 w-40 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden transition-all duration-300 origin-top-right ${
                  langDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'
                }`}
              >
                <div className="py-2 max-h-60 overflow-y-auto">
                  {availableLangs.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center space-x-3 transition-colors ${
                        lang === l.code
                          ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-500 font-bold'
                          : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <span className="text-lg">{l.flag}</span>
                      <span>{l.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="text-zinc-700 hover:text-orange-500 dark:text-zinc-300 transition-all p-2 rounded-full bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-sm"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* Single MENU + / CLOSE × Pill Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-700/80 text-zinc-900 dark:text-white hover:border-orange-500/60 hover:text-orange-500 dark:hover:text-orange-400 transition-all shadow-lg font-mono text-xs font-bold tracking-[0.18em] uppercase active:scale-95"
            >
              <span>{isOpen ? 'CLOSE' : 'MENU'}</span>
              {isOpen ? <X size={15} /> : <Plus size={15} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Right-Side Slide-In Editorial Sidebar (iqmal.dev style) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Blurred Backdrop on Left Side */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[65] bg-black/35 backdrop-blur-md"
            />

            {/* Right Sidebar Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-full sm:w-[430px] md:w-[480px] bg-[#141416] text-white border-l border-zinc-800/80 shadow-2xl flex flex-col justify-between px-8 sm:px-12 py-8 overflow-y-auto"
            >
              {/* Top Close Pill */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close Navigation Menu"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 text-zinc-950 hover:bg-orange-500 hover:text-white transition-all font-mono text-xs font-bold tracking-[0.18em] uppercase shadow-lg active:scale-95"
                >
                  <span>CLOSE</span>
                  <X size={15} />
                </button>
              </div>

              {/* Large Uppercase Numbered Navigation Links */}
              <div className="my-auto py-8 flex flex-col gap-1.5">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    aria-label={link.aria}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx + 0.08, duration: 0.35 }}
                    className="group flex items-center justify-between py-1.5"
                  >
                    <span className="text-3xl sm:text-4xl font-semibold uppercase tracking-tight text-zinc-100 group-hover:text-orange-400 group-hover:translate-x-2 transition-all duration-300">
                      {link.name}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 group-hover:text-orange-400 transition-colors">
                      {link.num}
                    </span>
                  </motion.a>
                ))}
              </div>

              {/* Bottom Socials Footer */}
              <div className="pt-6 border-t border-zinc-800/80">
                <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-zinc-500 mb-3">
                  SOCIALS
                </p>
                <div className="flex flex-wrap items-center gap-5 font-mono text-xs tracking-wider uppercase text-zinc-300">
                  <a
                    href="/CV_Danial_Gibran.pdf"
                    download="CV_Danial_Gibran.pdf"
                    className="hover:text-orange-400 transition-colors"
                  >
                    RESUME
                  </a>
                  <a
                    href="https://github.com/danialg1"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-orange-400 transition-colors"
                  >
                    GITHUB
                  </a>
                  <a
                    href="https://www.instagram.com/danial_g1bran/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-orange-400 transition-colors"
                  >
                    INSTAGRAM
                  </a>
                  <a
                    href="https://www.youtube.com/@suka_bola14"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-orange-400 transition-colors"
                  >
                    YOUTUBE
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
