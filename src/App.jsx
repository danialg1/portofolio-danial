import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { dict } from './data/constants';

import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Pontianak3DScene from './components/ui/Pontianak3DScene';
import SectionTransition3D from './components/ui/SectionTransition3D';
import IntroPreloader from './components/ui/IntroPreloader';

// Lazy loading components that are below the fold to improve LCP and TBT
const About = lazy(() => import('./sections/About'));
const Education = lazy(() => import('./sections/Education'));
const Projects = lazy(() => import('./sections/Projects'));
const Stack = lazy(() => import('./sections/Stack'));
const YoutubeSection = lazy(() => import('./sections/YoutubeSection'));
const MusicRoom = lazy(() => import('./sections/MusicRoom'));
const GithubTerminal = lazy(() => import('./sections/GithubTerminal'));
const Pontianak3D = lazy(() => import('./sections/Pontianak3D'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

function App() {
  // State for Language: default 'id'
  const [lang, setLang] = useState('id');
  const t = dict[lang];

  // State for Theme: default 'dark'
  const [theme, setTheme] = useState('dark');

  // Effect to apply theme class and HTML lang attribute
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Effect to apply document language
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Scroll progress bar animation
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <main className="bg-background-light dark:bg-[#06080f] min-h-screen text-zinc-900 dark:text-zinc-300 font-sans relative overflow-x-hidden selection:bg-orange-500/30 selection:text-orange-500 transition-colors duration-500 ease-in-out">
      <IntroPreloader />
      {/* Persistent Scroll-Reactive 3D Globe & Pontianak Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-35 dark:opacity-55">
        <Pontianak3DScene mode="background" className="w-full h-full" />
      </div>

      {/* Top Animated Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-400 to-cyan-400 origin-left z-[70] pointer-events-none"
      />

      <div className="relative z-10">
        <Navbar t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
        
        <Hero t={t} />
        
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div></div>}>
          <SectionTransition3D direction="left">
            <About t={t} />
          </SectionTransition3D>
          <SectionTransition3D direction="right">
            <Education t={t} />
          </SectionTransition3D>
          <SectionTransition3D direction="left">
            <Projects t={t} />
          </SectionTransition3D>
          <SectionTransition3D direction="right">
            <Stack t={t} lang={lang} />
          </SectionTransition3D>
          <SectionTransition3D direction="left">
            <GithubTerminal lang={lang} />
          </SectionTransition3D>
          <SectionTransition3D direction="center">
            <Pontianak3D lang={lang} />
          </SectionTransition3D>
          <SectionTransition3D direction="right">
            <YoutubeSection t={t} />
          </SectionTransition3D>
          <SectionTransition3D direction="left">
            <MusicRoom lang={lang} />
          </SectionTransition3D>
          <SectionTransition3D direction="center">
            <Contact t={t} />
          </SectionTransition3D>
          <Footer />
        </Suspense>
      </div>
    </main>
  );
}

export default App;