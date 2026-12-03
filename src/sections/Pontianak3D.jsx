import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Globe, MapPin, ZoomIn } from 'lucide-react';
import Pontianak3DScene from '../components/ui/Pontianak3DScene';

const Pontianak3D = ({ lang = 'id' }) => {
  const [focusPreset, setFocusPreset] = useState('pontianak');
  const isId = lang === 'id' || lang === 'ms';

  const presets = [
    {
      id: 'pontianak',
      label: isId ? 'Zoom Pontianak' : 'Zoom Pontianak',
      icon: ZoomIn,
    },
    {
      id: 'kalimantan',
      label: isId ? 'Pulau Kalimantan' : 'Borneo Island',
      icon: MapPin,
    },
    {
      id: 'globe',
      label: isId ? 'Globe Penuh' : 'Full Globe',
      icon: Globe,
    },
  ];

  return (
    <section id="pontianak" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24, rotateX: 8 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ perspective: 1200 }}
          className="relative rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-950/90 backdrop-blur-xl overflow-hidden shadow-2xl"
        >
          {/* Top HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-zinc-800/80 bg-zinc-900/60">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping" />
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-orange-400">
                  {isId ? 'Lokasi Asal • Garis Khatulistiwa' : 'Home Base • Equator Line'}
                </p>
                <h3 className="text-lg md:text-xl font-black text-white">
                  Pontianak, Kalimantan Barat — Indonesia
                </h3>
              </div>
            </div>

            {/* Interactive Zoom Controls */}
            <div className="flex flex-wrap items-center gap-2">
              {presets.map((item) => {
                const Icon = item.icon;
                const active = focusPreset === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFocusPreset(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      active
                        ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                        : 'bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700 hover:text-white'
                    }`}
                  >
                    <Icon size={14} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Interactive Globe Viewport */}
          <div className="relative h-[380px] md:h-[440px] w-full select-none">
            <Pontianak3DScene
              mode="interactive"
              focusPreset={focusPreset}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            />

            {/* Bottom-Left Coordinate Overlay */}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
              <div className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 rounded-2xl px-4 py-3 text-xs font-mono text-zinc-300 space-y-1">
                <div className="flex items-center gap-2 text-cyan-400 font-bold">
                  <Compass size={14} />
                  <span>0.0263° S, 109.3425° E</span>
                </div>
                <p className="text-zinc-400">
                  {isId
                    ? 'Geser globe dengan mouse/jari atau klik tombol zoom di atas.'
                    : 'Drag the 3D globe or click the zoom buttons above.'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pontianak3D;
