import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Disc3, Music2 } from 'lucide-react';

const INITIAL_TRACKS = [
  {
    id: 'habibi',
    title: 'Habibi',
    artist: 'Ricky Rich & ARAM Mafia',
    query: 'Ricky Rich Habibi',
    youtubeId: 'OU8ISPw-0Ig',
    accent: 'from-amber-600/35 via-orange-900/30 to-zinc-950',
  },
  {
    id: 'sekuat',
    title: 'Sekuat Hatimu',
    artist: 'Last Child',
    query: 'Last Child Sekuat Hatimu',
    youtubeId: 'eiq9Z4Cswf8',
    accent: 'from-cyan-600/35 via-slate-900/30 to-zinc-950',
  },
  {
    id: 'seluruh',
    title: 'Seluruh Nafas Ini',
    artist: 'Last Child ft. Giselle',
    query: 'Last Child Seluruh Nafas Ini',
    youtubeId: 'Ske9Nwk-TmA',
    accent: 'from-orange-600/35 via-zinc-900/40 to-zinc-950',
  },
  {
    id: 'starboy',
    title: 'Starboy',
    artist: 'The Weeknd',
    query: 'The Weeknd Starboy',
    youtubeId: '34Na4j8AVgA',
    accent: 'from-rose-600/35 via-purple-950/30 to-zinc-950',
  },
  {
    id: 'nights',
    title: 'The Nights',
    artist: 'Avicii',
    query: 'Avicii The Nights',
    youtubeId: 'UtF6Jej8yb4',
    accent: 'from-emerald-600/30 via-teal-950/30 to-zinc-950',
  },
];

const formatTime = (sec) => {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
};

const MusicRoom = ({ lang = 'id' }) => {
  const [tracks, setTracks] = useState(
    INITIAL_TRACKS.map((t) => ({
      ...t,
      cover: `https://i.ytimg.com/vi/${t.youtubeId}/hqdefault.jpg`,
    }))
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);

  const playerRef = useRef(null);
  const containerId = 'yt-music-room-player';
  const isId = lang === 'id' || lang === 'ms';
  const currentTrack = tracks[activeIndex];

  // Fetch high-res square album covers from iTunes Search API
  useEffect(() => {
    let mounted = true;
    const loadCovers = async () => {
      const updated = await Promise.all(
        INITIAL_TRACKS.map(async (track) => {
          const ytThumb = `https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`;
          try {
            const res = await fetch(
              `https://itunes.apple.com/search?term=${encodeURIComponent(track.query)}&entity=song&limit=1`
            );
            if (!res.ok) return { ...track, cover: ytThumb };
            const data = await res.json();
            const hit = data?.results?.[0];
            return {
              ...track,
              cover: hit?.artworkUrl100 ? hit.artworkUrl100.replace('100x100bb', '600x600bb') : ytThumb,
            };
          } catch {
            return { ...track, cover: ytThumb };
          }
        })
      );
      if (mounted) setTracks(updated);
    };
    loadCovers();
    return () => {
      mounted = false;
    };
  }, []);

  // Load YouTube IFrame API for full-length song playback
  useEffect(() => {
    let isMounted = true;

    const initPlayer = () => {
      if (!isMounted || playerRef.current || !window.YT?.Player) return;
      playerRef.current = new window.YT.Player(containerId, {
        height: '1',
        width: '1',
        videoId: INITIAL_TRACKS[0].youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
        },
        events: {
          onReady: (e) => {
            if (!isMounted) return;
            e.target.setVolume(volume);
            setDuration(e.target.getDuration() || 0);
            setPlayerReady(true);
          },
          onStateChange: (e) => {
            if (!isMounted) return;
            if (e.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              setDuration(e.target.getDuration() || 0);
            } else if (e.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (e.data === window.YT.PlayerState.ENDED) {
              setActiveIndex((prev) => (prev + 1) % INITIAL_TRACKS.length);
            }
          },
          onError: () => {
            if (!isMounted) return;
            setIsPlaying(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };
    }

    return () => {
      isMounted = false;
      if (playerRef.current?.destroy) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, []);

  // Poll playback progress while playing
  useEffect(() => {
    if (!isPlaying || !playerReady) return;
    const interval = setInterval(() => {
      const p = playerRef.current;
      if (p?.getCurrentTime) {
        setCurrentTime(p.getCurrentTime() || 0);
        const d = p.getDuration?.();
        if (d) setDuration(d);
      }
    }, 500);
    return () => clearInterval(interval);
  }, [isPlaying, playerReady]);

  // Switch YouTube video when activeIndex changes
  useEffect(() => {
    const p = playerRef.current;
    if (!playerReady || !p) return;
    setCurrentTime(0);
    if (isPlaying) {
      p.loadVideoById(currentTrack.youtubeId);
    } else {
      p.cueVideoById(currentTrack.youtubeId);
    }
    setTimeout(() => {
      const d = p.getDuration?.();
      if (d) setDuration(d);
    }, 600);
  }, [activeIndex, playerReady]);

  // Sync Volume
  useEffect(() => {
    const p = playerRef.current;
    if (!playerReady || !p?.setVolume) return;
    if (isMuted) {
      p.mute?.();
    } else {
      p.unMute?.();
      p.setVolume(volume);
    }
  }, [volume, isMuted, playerReady]);

  const togglePlay = () => {
    const p = playerRef.current;
    if (!playerReady || !p) return;
    if (isPlaying) {
      p.pauseVideo();
      setIsPlaying(false);
    } else {
      p.playVideo();
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % tracks.length);
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (playerReady && playerRef.current?.seekTo) {
      playerRef.current.seekTo(val, true);
    }
  };

  const getOffset = (idx) => {
    let diff = idx - activeIndex;
    const half = Math.floor(tracks.length / 2);
    if (diff > half) diff -= tracks.length;
    if (diff < -half) diff += tracks.length;
    return diff;
  };

  return (
    <section id="music" className="py-24 px-6 relative overflow-hidden">
      {/* Hidden YouTube Player for Full-Length Audio */}
      <div className="sr-only pointer-events-none" aria-hidden="true">
        <div id={containerId} />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-200/80 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-[11px] font-mono tracking-widest uppercase text-zinc-600 dark:text-zinc-400 mb-3">
            <Disc3 size={13} className={`text-orange-500 ${isPlaying ? 'animate-spin' : ''}`} />
            CURATED SOUNDTRACK // FULL AUDIO ARCHIVE
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold text-zinc-900 dark:text-white tracking-tight">
            {isId ? 'Ruang Dengar — Kurasi Musik & Eksplorasi' : 'Listening Room — Curated Music & Exploration'}
          </h2>
        </motion.div>

        {/* Outer Container Card (Light & Dark Adaptive) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[2rem] p-3 sm:p-5 bg-white/90 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/90 shadow-2xl backdrop-blur-xl"
        >
          {/* Dark Coverflow Stage */}
          <div
            className={`relative rounded-[1.5rem] overflow-hidden bg-gradient-to-br ${currentTrack.accent} bg-[#09090b] px-4 sm:px-8 pt-12 pb-8 transition-colors duration-700`}
          >
            {/* Ambient Spotlight */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(249,115,22,0.16),transparent_65%)] pointer-events-none" />

            {/* 3D Coverflow Cards */}
            <div
              style={{ perspective: 1200 }}
              className="relative h-[260px] sm:h-[300px] flex items-center justify-center select-none"
            >
              {tracks.map((track, idx) => {
                const offset = getOffset(idx);
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;

                return (
                  <motion.div
                    key={track.id}
                    onClick={() => setActiveIndex(idx)}
                    animate={{
                      x: offset * 105,
                      scale: isCenter ? 1 : Math.max(0.72, 1 - absOffset * 0.14),
                      rotateY: offset * -18,
                      zIndex: 20 - absOffset,
                      opacity: absOffset > 2 ? 0 : Math.max(0.45, 1 - absOffset * 0.25),
                    }}
                    transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                    className={`absolute w-[175px] sm:w-[215px] rounded-2xl overflow-hidden border bg-zinc-950/95 shadow-2xl cursor-pointer ${
                      isCenter
                        ? 'border-white/30 shadow-[0_25px_50px_rgba(0,0,0,0.75)]'
                        : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="relative aspect-square w-full overflow-hidden bg-zinc-900">
                      <img
                        src={track.cover}
                        alt={track.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      {isCenter && isPlaying && (
                        <div className="absolute top-2.5 right-2.5 px-2 py-1 rounded-full bg-black/70 backdrop-blur-md flex items-center gap-1">
                          <span className="w-1 h-2.5 bg-orange-500 rounded-full animate-bounce" />
                          <span className="w-1 h-3.5 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                          <span className="w-1 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                        </div>
                      )}
                    </div>
                    <div className="p-3 text-center bg-zinc-950/95">
                      <p className="text-sm font-bold text-white truncate">{track.title}</p>
                      <p className="text-[11px] text-zinc-400 truncate mt-0.5">{track.artist}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Player Control Bar */}
            <div className="mt-6 max-w-2xl mx-auto rounded-2xl bg-zinc-950/75 backdrop-blur-xl border border-white/10 px-5 py-4 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Track Status & Progress */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 text-zinc-300 truncate pr-2">
                      <Music2 size={12} className="text-orange-500 shrink-0" />
                      {isPlaying
                        ? isId
                          ? `Sedang diputar • ${currentTrack.title}`
                          : `Now playing • ${currentTrack.title}`
                        : isId
                        ? `Siap diputar • ${currentTrack.title}`
                        : `Ready • ${currentTrack.title}`}
                    </span>
                    <span className="shrink-0">
                      {formatTime(currentTime)} / {duration ? formatTime(duration) : 'Full'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    aria-label="Seek audio"
                    className="w-full h-1.5 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-orange-500"
                  />
                </div>

                {/* Controls + Volume */}
                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous track"
                      className="p-2 text-zinc-400 hover:text-white transition-colors"
                    >
                      <SkipBack size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="w-11 h-11 rounded-full bg-white text-zinc-950 hover:bg-orange-500 hover:text-white flex items-center justify-center transition-all shadow-lg active:scale-95"
                    >
                      {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next track"
                      className="p-2 text-zinc-400 hover:text-white transition-colors"
                    >
                      <SkipForward size={18} />
                    </button>
                  </div>

                  {/* Volume */}
                  <div className="flex items-center gap-2 border-l border-zinc-800 pl-3">
                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      aria-label="Toggle mute"
                      className="text-zinc-400 hover:text-white transition-colors"
                    >
                      {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        setIsMuted(false);
                        setVolume(Number(e.target.value));
                      }}
                      aria-label="Volume"
                      className="w-16 h-1 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MusicRoom;
